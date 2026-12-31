"use client"

import { useEffect, useState } from "react";

import { useWords } from "../lib/words";
import Icon from "./Icon";

const CopyButton: React.FC<{
    text: string
    , label: string
    , primary?: boolean
}> = ({ text, label, primary }) => {
    const { copied, copyFailed } = useWords();
    const [state, setState] = useState<"" | "done" | "failed">("");

    useEffect(() => {
        const timer = setTimeout(() => setState(""), 2500);
        return () => clearTimeout(timer);
    }, [state]);

    const fnCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setState("done");
        }
        catch {
            setState("failed");
        }
    }

    return <button type="button" className={`thoth-button thoth-lg ${primary ? "thoth-button-primary" : ""}`} onClick={fnCopy}>
        <Icon name={state === "done" ? "done" : "copy"} />
        <span aria-live="polite">{state === "done" ? copied : state === "failed" ? copyFailed : label}</span>
    </button>
}

export default CopyButton;
