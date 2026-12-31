"use client"

import { useEffect, useRef } from "react";
import Image from "next/image";

import { Decks, fnCardImg, TDeckKey } from "../lib/decks";
import { TPlace, useWords } from "../lib/words";
import Icon from "./Icon";

/** One card, as large as it can be. A swipe or an arrow key goes to the next. */
const View: React.FC<{
    kind: TDeckKey
    , places: Array<TPlace>
    , idx: number
    , fnSetIdx: (idx: number | undefined) => void
}> = ({ kind, places, idx, fnSetIdx }) => {
    const ref = useRef<HTMLDialogElement>(null);
    const from = useRef<{ x: number, y: number } | undefined>(undefined);
    const { name, card, reversed, fullName } = places[idx];
    const words = useWords();

    const fnGo = (step: number) => { if (places[idx + step]) { fnSetIdx(idx + step); } };

    useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        // Not its first button: the arrow keys work from here
        dialog?.focus();
        return () => dialog?.close();
    }, []);

    return <dialog ref={ref} className="thoth-view" tabIndex={-1} aria-label={`${name}: ${fullName}`}
        onCancel={(e) => { e.preventDefault(); fnSetIdx(undefined); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") { fnGo(-1); } if (e.key === "ArrowRight") { fnGo(1); } }}
        onTouchStart={(e) => { from.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : undefined; }}
        onTouchEnd={(e) => {
            const start = from.current;
            const { clientX, clientY } = e.changedTouches[0];
            from.current = undefined;

            // Not while the page is enlarged with two fingers: then a finger moves the picture
            if (start && (window.visualViewport?.scale ?? 1) < 1.05
                && Math.abs(clientX - start.x) > 45 && Math.abs(clientX - start.x) > 1.5 * Math.abs(clientY - start.y)
            ) {
                fnGo(clientX < start.x ? 1 : -1);
            }
        }}
    >
        <div className="thoth-view-in" onClick={(e) => { if (!(e.target as HTMLElement).closest("button")) { fnSetIdx(undefined); } }}>
            <Image src={fnCardImg(kind, card)} alt="" width={Decks[kind].width} height={Decks[kind].height} unoptimized priority
                data-reversed={reversed ? "" : undefined}
            />
            <p aria-live="polite"><b>{name}</b><span>{fullName}</span></p>
            {places.length > 1 && <>
                <button type="button" data-to="back" className="thoth-button thoth-button-quiet thoth-lg" aria-label={words.previousCard}
                    disabled={idx === 0} onClick={() => fnGo(-1)}
                ><Icon name="back" /></button>
                <button type="button" data-to="on" className="thoth-button thoth-button-quiet thoth-lg" aria-label={words.nextCard}
                    disabled={idx === places.length - 1} onClick={() => fnGo(1)}
                ><Icon name="on" /></button>
            </>}
        </div>
        <button type="button" className="thoth-button thoth-button-quiet thoth-lg thoth-icon-button thoth-close" aria-label={words.close}
            onClick={() => fnSetIdx(undefined)}
        ><Icon name="close" /></button>
    </dialog>
}

export default View;
