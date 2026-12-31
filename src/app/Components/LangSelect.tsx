"use client"

import { fnKeep } from "../lib/memory";
import { Langs, TLang, useWords, Words } from "../lib/words";
import Icon from "./Icon";

const LangSelect: React.FC<{ value: TLang, fnOnChange: (lang: TLang) => void }> = ({ value, fnOnChange }) => {
    const { language } = useWords();

    return <span className="thoth-select">
        <select className="thoth-input thoth-md" aria-label={language} value={value}
            onChange={(e) => {
                const next = Langs.find((v) => v === e.target.value) ?? value;
                fnKeep("lang", next);
                fnOnChange(next);
            }}
        >
            {Langs.map((v) => <option key={v} value={v} lang={v}>{Words[v].lang}</option>)}
        </select>
        <Icon name="down" />
    </span>
}

export default LangSelect;
