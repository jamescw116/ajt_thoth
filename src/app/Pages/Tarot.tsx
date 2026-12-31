"use client"

import { KeyboardEvent, useEffect, useState } from "react";

import { useSearchParams } from "next/navigation";

import Cards from "../Components/Cards";
import CopyButton from "../Components/CopyButton";
import Icon from "../Components/Icon";
import SchemeButton, { fnLoadScheme, TScheme } from "../Components/SchemeButton";
import Share from "../Components/Share";
import SpreadPicker from "../Components/SpreadPicker";
import View from "../Components/View";

import { CardName } from "../lib/cards";
import { fnFromLink, fnLink, fnText } from "../lib/link";
import { fnNewDeck, fnShuffle } from "../lib/shuffle";
import { fnPlaces, Spreads, TReading, TSpreadKey } from "../lib/spreads";

const Tabs = ["Cards", "Text"] as const;
type TTab = typeof Tabs[number];

const Tarot: React.FC = () => {
    const searchParams = useSearchParams();

    // Only the last reading can still lie face down
    const [{ list, at }, setReadings] = useState<{ list: Array<TReading>, at: number }>(() => ({
        list: [fnFromLink(searchParams) ?? { id: 0, spread: "Relationship", deck: fnNewDeck(), shown: false, picked: 0 }]
        , at: 0
    }));
    // The reading whose cards turn over in front of the eyes; an older one simply lies there
    const [fresh, setFresh] = useState<number | undefined>(undefined);
    const [tab, setTab] = useState<TTab>("Cards");
    const [view, setView] = useState<number | undefined>(undefined);
    const [sharing, setSharing] = useState<boolean>(false);
    const [scheme, setScheme] = useState<TScheme>(fnLoadScheme);

    useEffect(() => {
        document.documentElement.style.colorScheme = scheme === "system" ? "light dark" : scheme;
    }, [scheme]);

    const reading = list[at];
    const isFree = reading.spread === "Free";
    const places = fnPlaces(reading);

    /** A new reading after the others, in place of one that was never shown. */
    const fnStart = (spread: TSpreadKey, more: Partial<TReading> = {}) => {
        const last = list[list.length - 1];
        const kept = list.filter(({ shown }) => shown);

        setReadings({
            list: [...kept, { id: last.id + 1, spread, deck: fnShuffle(last.deck), shown: false, picked: 0, ...more }]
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
            else { fnChange({ picked: Math.min(reading.picked + 1, CardName.length) }); }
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

    return <div className="thoth" data-scheme={scheme === "system" ? undefined : scheme}>
        <div className="thoth-page">
            <div className="thoth-brand"><Icon name="cross" />Ask James Tarot</div>
            <div className="thoth-of"><h1>{Spreads[reading.spread].title}</h1></div>
            <div className="thoth-tools"><SchemeButton value={scheme} fnOnChange={setScheme} /></div>

            <div className="thoth-side">
                <SpreadPicker value={reading.spread} fnOnChange={(spread) => fnStart(spread)} />
                <div className="thoth-do">
                    <button type="button" className={`thoth-button thoth-lg ${isFree && !reading.shown && reading.picked > 0 ? "" : "thoth-button-primary"}`}
                        disabled={isFree && !reading.shown && reading.picked >= CardName.length} onClick={fnDraw}
                    >{isFree ? "Draw a card" : reading.shown ? "Draw again" : "Draw"}</button>
                    {isFree && !reading.shown && reading.picked > 0 && <>
                        <button type="button" className="thoth-button thoth-button-primary thoth-lg" onClick={fnShow}>Show</button>
                        <button type="button" className="thoth-button thoth-button-quiet thoth-lg" onClick={() => fnStart("Free")}>Reset</button>
                    </>}
                    {reading.shown && <button type="button" className="thoth-button thoth-lg" onClick={fnShare}><Icon name="share" />Share</button>}
                </div>
            </div>

            <main className="thoth-main">
                <div className="thoth-tabbar">
                    <div className="thoth-tablist" role="tablist" aria-label="Reading" onKeyDown={fnTabKey}>
                        {Tabs.map((v) => (
                            <button key={v} type="button" role="tab" id={`tab-${v}`} aria-selected={v === tab} aria-controls="panel"
                                tabIndex={v === tab ? 0 : -1} onClick={() => setTab(v)}
                            >{v}</button>
                        ))}
                    </div>
                    {list.length > 1 && <div className="thoth-turn" role="group" aria-label="Readings">
                        <button type="button" className="thoth-button thoth-button-quiet thoth-lg thoth-icon-button" aria-label="Previous reading"
                            disabled={at === 0} onClick={() => fnGo(at - 1)}
                        ><Icon name="back" /></button>
                        <span>{at + 1} / {list.length}</span>
                        <button type="button" className="thoth-button thoth-button-quiet thoth-lg thoth-icon-button" aria-label="Next reading"
                            disabled={at === list.length - 1} onClick={() => fnGo(at + 1)}
                        ><Icon name="on" /></button>
                    </div>}
                </div>
                <div className="thoth-tabpanel" role="tabpanel" id="panel" aria-labelledby={`tab-${tab}`}>
                    {tab === "Cards"
                        ? <Cards key={reading.id} reading={reading} fresh={fresh === reading.id} fnOnOpen={setView} />
                        : <div className="thoth-text">
                            {reading.shown
                                ? <><pre>{fnText(reading)}</pre><CopyButton key={reading.id} text={fnText(reading)} label="Copy text" /></>
                                : <p>The cards still lie face down.</p>
                            }
                        </div>
                    }
                </div>
            </main>
        </div>

        {view !== undefined && places[view] && <View places={places} idx={view} fnSetIdx={setView} />}
        {sharing && <Share url={fnLink(reading)} fnOnClose={() => setSharing(false)} />}
    </div>
};

export default Tarot;
