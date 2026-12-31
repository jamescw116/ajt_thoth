"use client"

import { CSSProperties, useState } from "react";
import Image from "next/image";

import { fnCardImg } from "../lib/cards";
import { fnShape, Spreads, TReading, TSpread } from "../lib/spreads";
import { fnPlaces, TPlace, useWords } from "../lib/words";

const Card: React.FC<{
    place: TPlace
    , idx: number
    , shown: boolean
    , fresh: boolean
    , dealt: boolean
    , fnOnOpen: () => void
}> = ({ place, idx, shown, fresh, dealt, fnOnOpen }) => {
    // It turns when there is something to see on the other side
    const [loaded, setLoaded] = useState<boolean>(false);
    const { faceDown } = useWords();

    return <button type="button" className="thoth-card" disabled={!shown} onClick={fnOnOpen}
        style={{ "--i": Math.min(idx, 12) } as CSSProperties} data-dealt={dealt ? "" : undefined}
        aria-label={shown ? `${place.name}: ${place.cardName}` : `${place.name}: ${faceDown}`}
    >
        <span className="thoth-faces"
            data-turned={shown && loaded ? "" : undefined} data-fresh={fresh ? "" : undefined}
        >
            <Image src={fnCardImg()} alt="" width={344} height={512} unoptimized priority />
            <Image src={fnCardImg(place.card)} alt="" width={344} height={512} unoptimized priority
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
            <Image src={fnCardImg()} alt="" width={344} height={512} unoptimized />
            <p>{words.empty}</p>
        </div>
    }

    return <ol className="thoth-cards" data-wheel={fnAt ? "" : undefined} data-last={reading.spread === "Chakras" ? "" : undefined}
        style={{ "--cols": cols, "--rows": rows, "--cols-s": colsNarrow, "--rows-s": rowsNarrow } as CSSProperties}
    >
        {places.map((place, i) => {
            const [x, y] = fnAt?.(i) ?? [0, 0];

            return <li key={`${reading.id}-${i}`} className="thoth-place" style={fnAt && { "--x": x, "--y": y } as CSSProperties}>
                <Card place={place} idx={i} shown={reading.shown} fresh={fresh}
                    // The ones on the page from the start simply lie there
                    dealt={!reading.shown && (reading.id > 0 || reading.spread === "Free")} fnOnOpen={() => fnOnOpen(i)} />
                <p>
                    <b>{place.short}</b>
                    {reading.shown && <span>{place.cardName}</span>}
                </p>
            </li>
        })}
    </ol>
}

export default Cards;
