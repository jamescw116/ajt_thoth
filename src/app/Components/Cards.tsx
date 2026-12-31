"use client"

import { CSSProperties, useState } from "react";
import Image from "next/image";

import { Decks, fnCardImg, TDeckKey } from "../lib/decks";
import { fnShape, Spreads, TReading, TSpread } from "../lib/spreads";
import { fnPlaces, TPlace, useWords, Words } from "../lib/words";

const Card: React.FC<{
    kind: TDeckKey
    , place: TPlace
    , idx: number
    , shown: boolean
    , fresh: boolean
    , dealt: boolean
    , fnOnOpen: () => void
}> = ({ kind, place, idx, shown, fresh, dealt, fnOnOpen }) => {
    // It turns when there is something to see on the other side
    const [loaded, setLoaded] = useState<boolean>(false);
    const { faceDown } = useWords();
    const { width, height } = Decks[kind];

    return <button type="button" className="thoth-card" disabled={!shown} onClick={fnOnOpen}
        style={{ "--i": Math.min(idx, 12) } as CSSProperties} data-dealt={dealt ? "" : undefined}
        aria-label={shown ? `${place.name}: ${place.fullName}` : `${place.name}: ${faceDown}`}
    >
        <span className="thoth-faces"
            data-turned={shown && loaded ? "" : undefined} data-fresh={fresh ? "" : undefined}
        >
            <Image src={fnCardImg(kind)} alt="" width={width} height={height} unoptimized priority />
            <Image src={fnCardImg(kind, place.card)} alt="" width={width} height={height} unoptimized priority
                data-reversed={place.reversed ? "" : undefined}
                onLoad={() => setLoaded(true)} onError={() => setLoaded(true)}
            />
        </span>
    </button>
}

const Cards: React.FC<{
    reading: TReading
    , fresh: boolean
    , fnOnOpen: (idx: number) => void
}> = ({ reading, fresh, fnOnOpen }) => {
    const { fnAt }: TSpread = Spreads[reading.spread];
    const { cols, rows, colsNarrow, rowsNarrow } = fnShape(reading);
    const words = useWords();
    const places = fnPlaces(reading, words);

    if (places.length === 0) {
        return <div className="thoth-empty">
            <Image src={fnCardImg(reading.kind)} alt="" width={Decks[reading.kind].width} height={Decks[reading.kind].height} unoptimized />
            <p>{words.empty}</p>
        </div>
    }

    return <ol className="thoth-cards" data-wheel={fnAt ? "" : undefined} data-last={reading.spread === "Chakras" ? "" : undefined}
        style={{ "--cols": cols, "--rows": rows, "--cols-s": colsNarrow, "--rows-s": rowsNarrow } as CSSProperties}
    >
        {places.map((place, i) => {
            const [x, y] = fnAt?.(i) ?? [0, 0];
            const way = reading.shown && place.reversed && <i>{words.reversedShort}</i>;
            // The names of the cards are long in English, so there it stands on the line above
            const above = words === Words.en;

            return <li key={`${reading.id}-${i}`} className="thoth-place" style={fnAt && { "--x": x, "--y": y } as CSSProperties}>
                <Card kind={reading.kind} place={place} idx={i} shown={reading.shown} fresh={fresh}
                    // The ones on the page from the start simply lie there
                    dealt={!reading.shown && (reading.id > 0 || reading.spread === "Free")} fnOnOpen={() => fnOnOpen(i)} />
                <p>
                    <b><span>{place.short}</span>{above && way}</b>
                    {reading.shown && <span title={place.fullName}><span>{place.cardName}</span>{!above && way}</span>}
                </p>
            </li>
        })}
    </ol>
}

export default Cards;
