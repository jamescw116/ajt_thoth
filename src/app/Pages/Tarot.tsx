"use client"

import { CSSProperties, KeyboardEvent, useEffect, useState } from "react";

import { useSearchParams } from "next/navigation";

import Cards from "../Components/Cards";
import CopyButton from "../Components/CopyButton";
import DeckSelect, { fnLoadDeck } from "../Components/DeckSelect";
import Icon from "../Components/Icon";
import LangSelect from "../Components/LangSelect";
import SchemeButton, { fnLoadScheme, TScheme } from "../Components/SchemeButton";
import Share from "../Components/Share";
import SpreadPicker from "../Components/SpreadPicker";
import View from "../Components/View";

import { Decks, TDeckKey } from "../lib/decks";
import { fnFromLink, fnLink } from "../lib/link";
import { fnNewDeck, fnShuffle } from "../lib/shuffle";
import { TReading, TSpreadKey } from "../lib/spreads";
import { fnFirstLang, fnPlaces, fnText, LangContext, TLang, Words } from "../lib/words";

const Tabs = ["cards", "text"] as const;
type TTab = typeof Tabs[number];

const Tarot: React.FC = () => {
    const searchParams = useSearchParams();

    // Only the last reading can still lie face down
    const [{ list, at }, setReadings] = useState<{ list: Array<TReading>, at: number }>(() => {
        const kind = fnLoadDeck();

        return {
            list: [fnFromLink(searchParams) ?? { id: 0, spread: "Relationship", kind, deck: fnNewDeck(kind), shown: false, picked: 0 }]
            , at: 0
        };
    });
    // The reading whose cards turn over in front of the eyes; an older one simply lies there
    const [fresh, setFresh] = useState<number | undefined>(undefined);
    const [tab, setTab] = useState<TTab>("cards");
    const [view, setView] = useState<number | undefined>(undefined);
    const [sharing, setSharing] = useState<boolean>(false);
    const [scheme, setScheme] = useState<TScheme>(fnLoadScheme);
    const [lang, setLang] = useState<TLang>(fnFirstLang);
    const words = Words[lang];

    useEffect(() => {
        document.documentElement.style.colorScheme = scheme === "system" ? "light dark" : scheme;
    }, [scheme]);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const reading = list[at];
    const { cnt, width, height } = Decks[reading.kind];
    const isFree = reading.spread === "Free";
    const places = fnPlaces(reading, words);

    /** A new reading after the others, in place of one that was never shown. */
    const fnStart = (spread: TSpreadKey, more: Partial<TReading> = {}, kind: TDeckKey = reading.kind) => {
        const last = list[list.length - 1];
        const deck = last.kind === kind ? fnShuffle(last.deck, Decks[kind].reversible) : fnNewDeck(kind);
        const kept = list.filter(({ shown }) => shown);

        setReadings({
            list: [...kept, { id: last.id + 1, spread, kind, deck, shown: false, picked: 0, ...more }]
            , at: kept.length
        });
        setFresh(more.shown ? last.id + 1 : undefined);
    }

    const fnChange = (more: Partial<TReading>) => (
        setReadings({ list: list.map((v, i) => (i === at ? { ...v, ...more } : v)), at })
    );

    const fnShow = () => {
        fnChange({ shown: true });
        setFresh(reading.id);
    }

    const fnDraw = () => {
        if (isFree) {
            if (reading.shown) { fnStart("Free", { picked: 1 }); }
            else { fnChange({ picked: Math.min(reading.picked + 1, cnt) }); }
        }
        else if (reading.shown) { fnStart(reading.spread, { shown: true }); }
        else { fnShow(); }
    }

    const fnGo = (nAt: number) => {
        setReadings({ list, at: nAt });
        setFresh(undefined);
    }

    const fnShare = async () => {
        // A phone has its own list of who to send it to
        if (window.matchMedia("(pointer: coarse)").matches && typeof navigator.share === "function") {
            try {
                await navigator.share({ title: document.title, url: fnLink(reading) });
                return;
            }
            catch (error) {
                if ((error as Error).name === "AbortError") { return; }
            }
        }

        setSharing(true);
    }

    const fnTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") { return; }

        const idx = 1 - Tabs.indexOf(tab);
        setTab(Tabs[idx]);
        (e.currentTarget.children[idx] as HTMLElement).focus();
    }

    return <LangContext.Provider value={lang}><div className="thoth" data-scheme={scheme === "system" ? undefined : scheme}
        style={{ "--ratio": (width / height).toFixed(4) } as CSSProperties}
    >
        <div className="thoth-page">
            <div className="thoth-brand"><Icon name="cross" />Ask James Tarot</div>
            <div className="thoth-of"><h1>{words.titles[reading.spread]}</h1></div>
            <div className="thoth-tools"><LangSelect value={lang} fnOnChange={setLang} /><SchemeButton value={scheme} fnOnChange={setScheme} /></div>

            <div className="thoth-side">
                <div className="thoth-pick">
                    <DeckSelect value={reading.kind} fnOnChange={(kind) => fnStart(reading.spread, {}, kind)} />
                    <SpreadPicker value={reading.spread} fnOnChange={(spread) => fnStart(spread)} />
                </div>
                <div className="thoth-do">
                    <button type="button" className={`thoth-button thoth-lg ${isFree && !reading.shown && reading.picked > 0 ? "" : "thoth-button-primary"}`}
                        disabled={isFree && !reading.shown && reading.picked >= cnt} onClick={fnDraw}
                    >{isFree ? words.drawCard : reading.shown ? words.drawAgain : words.draw}</button>
                    {isFree && !reading.shown && reading.picked > 0 && (
                        <button type="button" className="thoth-button thoth-button-primary thoth-lg" onClick={fnShow}>{words.show}</button>
                    )}
                    {/* One shuffle, and the cards lie face down: the next draw only turns them */}
                    <button type="button" className="thoth-button thoth-lg" onClick={() => fnStart(reading.spread)}><Icon name="shuffle" />{words.shuffle}</button>
                    {reading.shown && <button type="button" className="thoth-button thoth-lg" aria-label={words.share} title={words.share} onClick={fnShare}>
                        <Icon name="share" /><span className="thoth-word">{words.share}</span>
                    </button>}
                </div>
            </div>

            <main className="thoth-main">
                <div className="thoth-tabbar">
                    <div className="thoth-tablist" role="tablist" aria-label={words.reading} onKeyDown={fnTabKey}>
                        {Tabs.map((v) => (
                            <button key={v} type="button" role="tab" id={`tab-${v}`} aria-selected={v === tab} aria-controls="panel"
                                tabIndex={v === tab ? 0 : -1} onClick={() => setTab(v)}
                            >{words[v]}</button>
                        ))}
                    </div>
                    {list.length > 1 && <div className="thoth-turn" role="group" aria-label={words.readings}>
                        <button type="button" className="thoth-button thoth-button-quiet thoth-lg thoth-icon-button" aria-label={words.previous}
                            disabled={at === 0} onClick={() => fnGo(at - 1)}
                        ><Icon name="back" /></button>
                        <span>{at + 1} / {list.length}</span>
                        <button type="button" className="thoth-button thoth-button-quiet thoth-lg thoth-icon-button" aria-label={words.next}
                            disabled={at === list.length - 1} onClick={() => fnGo(at + 1)}
                        ><Icon name="on" /></button>
                    </div>}
                </div>
                <span className="thoth-hidden" role="status">{reading.id > 0 && !reading.shown && reading.picked === 0 ? words.shuffled : ""}</span>
                <div className="thoth-tabpanel" role="tabpanel" id="panel" aria-labelledby={`tab-${tab}`}>
                    {tab === "cards"
                        ? <Cards key={reading.id} reading={reading} fresh={fresh === reading.id} fnOnOpen={setView} />
                        : <div className="thoth-text">
                            {reading.shown
                                ? <><pre>{fnText(reading, words)}</pre><CopyButton key={`${reading.id}-${lang}`} text={fnText(reading, words)} label={words.copyText} /></>
                                : <p>{words.stillDown}</p>
                            }
                        </div>
                    }
                </div>
            </main>
        </div>

        {view !== undefined && places[view] && <View kind={reading.kind} places={places} idx={view} fnSetIdx={setView} />}
        {sharing && <Share url={fnLink(reading)} fnOnClose={() => setSharing(false)} />}
    </div></LangContext.Provider>
};

export default Tarot;
