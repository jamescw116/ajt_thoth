"use client"

import { useEffect, useRef } from "react";

import { useWords } from "../lib/words";
import CopyButton from "./CopyButton";
import Icon from "./Icon";

const fnWays = (url: string, newTab: string): Array<[string, string]> => {
    const text = encodeURIComponent(url);

    return [
        ["WhatsApp", `https://api.whatsapp.com/send?text=${text}`]
        , ["Telegram", `https://t.me/share/url?url=${text}`]
        , ["Teams", `https://teams.microsoft.com/l/chat/0/0?message=${text}`]
        , [newTab, url]
    ];
}

const Share: React.FC<{ url: string, fnOnClose: () => void }> = ({ url, fnOnClose }) => {
    const words = useWords();
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    return <dialog ref={ref} className="thoth-dialog thoth-dialog-sm thoth-dialog-sheet" aria-labelledby="share-title"
        onCancel={(e) => { e.preventDefault(); fnOnClose(); }}
        // What is inside fills it, so only a press outside is on the dialog itself
        onClick={(e) => { if (e.target === e.currentTarget) { fnOnClose(); } }}
    >
        <div className="thoth-dialog-frame">
            <header className="thoth-dialog-head">
                <h2 id="share-title">{words.shareTitle}</h2>
                <button type="button" className="thoth-button thoth-button-quiet thoth-md thoth-icon-button" aria-label={words.close} onClick={fnOnClose}>
                    <Icon name="close" />
                </button>
            </header>
            <div className="thoth-dialog-body thoth-share">
                <p>{words.shareHint}</p>
                <div className="thoth-link">
                    <input className="thoth-input thoth-lg" aria-label={words.link} readOnly value={url} onFocus={(e) => e.target.select()} />
                    <CopyButton text={url} label={words.copy} primary />
                </div>
                <div className="thoth-ways">
                    {fnWays(url, words.newTab).map(([name, href]) => (
                        <a key={name} className="thoth-button thoth-lg" href={href} target="_blank" rel="noreferrer">{name}</a>
                    ))}
                </div>
            </div>
        </div>
    </dialog>
}

export default Share;
