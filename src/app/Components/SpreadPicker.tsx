"use client"

import { useEffect, useRef } from "react";

import { SpreadKeys, Spreads, TSpread, TSpreadKey } from "../lib/spreads";
import { useWords } from "../lib/words";

/** How the cards of a spread lie, in small. */
const Mini: React.FC<{ spread: TSpreadKey }> = ({ spread }) => {
    const { cnt, cols, rows, fnAt }: TSpread = Spreads[spread];
    const cards: Array<[number, number]> = spread === "Free"
        ? [[0, 0], [1, 0]]
        : Array.from({ length: cnt }, (_, i) => fnAt?.(i) ?? [i % cols, Math.floor(i / cols)]);
    const [w, h] = spread === "Free" ? [3, 1] : [cols, rows];
    // A row of the houses is half a card high
    const high = fnAt ? 4.5 : 9;

    return <svg viewBox={`0 0 ${w * 7 - 1} ${h * 9 + (h - 1)}`} fill="currentColor" aria-hidden="true">
        {cards.map(([x, y], i) => <rect key={i} x={x * 7} y={y * (high + (fnAt ? 0.5 : 1))} width="6" height={fnAt ? 8 : 9} rx="1" />)}
        {spread === "Free" && <rect x="14.4" y="0.4" width="5.2" height="8.2" rx="0.8" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.6 1.2" />}
    </svg>
}

const SpreadPicker: React.FC<{
    value: TSpreadKey
    , fnOnChange: (spread: TSpreadKey) => void
}> = ({ value, fnOnChange }) => {
    const words = useWords();
    const ref = useRef<HTMLFieldSetElement>(null);

    // On a phone they slide, across or down, and the chosen one should be seen
    useEffect(() => {
        const fnSee = () => {
            const list = ref.current;
            const label = list?.querySelector(":checked")?.parentElement;
            if (!list || !label) { return; }

            const a = list.getBoundingClientRect();
            const b = label.getBoundingClientRect();
            list.scrollBy({ left: b.left + b.width / 2 - a.left - a.width / 2, top: b.top + b.height / 2 - a.top - a.height / 2 });
        }

        fnSee();
        window.addEventListener("resize", fnSee);
        return () => window.removeEventListener("resize", fnSee);
    }, [value]);

    return <fieldset ref={ref} className="thoth-spreads">
        <legend className="thoth-hidden">{words.spread}</legend>
        {SpreadKeys.map((key) => (
            <label key={key} className="thoth-spread">
                <input type="radio" name="spread" checked={key === value} onChange={() => fnOnChange(key)} />
                <Mini spread={key} />
                <span>{words.titles[key]}</span>
                <small>{key === "Free" ? words.any : Spreads[key].cnt}</small>
            </label>
        ))}
    </fieldset>
}

export default SpreadPicker;
