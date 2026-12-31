"use client"

import { CSSProperties, useState } from "react";
import Image from "next/image";

import { fnCardImg, fnCardName } from "../lib/cards";
import { fnPlaces, fnShape, Spreads, TPlace, TReading, TSpread } from "../lib/spreads";

const Card: React.FC<{
    place: TPlace
    , idx: number
    , shown: boolean
    , fresh: boolean
    , fnOnOpen: () => void
}> = ({ place, idx, shown, fresh, fnOnOpen }) => {
    // It turns when there is something to see on the other side
    const [loaded, setLoaded] = useState<boolean>(false);
    const name = fnCardName(place.card);

    return <button type="button" className="thoth-card" disabled={!shown} onClick={fnOnOpen}
        aria-label={shown ? `${place.name}: ${name}` : `${place.name}: face down`}
    >
        <span className="thoth-faces" style={{ "--i": Math.min(idx, 12) } as CSSProperties}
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
    const places = fnPlaces(reading);

    if (places.length === 0) {
        return <div className="thoth-empty">
            <Image src={fnCardImg()} alt="" width={344} height={512} unoptimized />
            <p>Draw one card at a time, as many as you like, then show them all.</p>
        </div>
    }

    return <ol className="thoth-cards" data-wheel={fnAt ? "" : undefined} data-last={reading.spread === "Chakras" ? "" : undefined}
        style={{ "--cols": cols, "--rows": rows, "--cols-s": colsNarrow, "--rows-s": rowsNarrow } as CSSProperties}
    >
        {places.map((place, i) => {
            const [x, y] = fnAt?.(i) ?? [0, 0];

            return <li key={`${reading.id}-${i}`} className="thoth-place" style={fnAt && { "--x": x, "--y": y } as CSSProperties}>
                <Card place={place} idx={i} shown={reading.shown} fresh={fresh} fnOnOpen={() => fnOnOpen(i)} />
                <p>
                    <b>{place.short}</b>
                    {reading.shown && <span>{fnCardName(place.card)}</span>}
                </p>
            </li>
        })}
    </ol>
}

export default Cards;
