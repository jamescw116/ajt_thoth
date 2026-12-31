"use client"

import { DeckKeys, TDeckKey } from "../lib/decks";
import { fnKeep, fnRecall } from "../lib/memory";
import { useWords } from "../lib/words";
import Icon from "./Icon";

export const fnLoadDeck = (): TDeckKey => DeckKeys.find((v) => v === fnRecall("deck")) ?? DeckKeys[0];

const DeckSelect: React.FC<{ value: TDeckKey, fnOnChange: (deck: TDeckKey) => void }> = ({ value, fnOnChange }) => {
    const { deck, decks } = useWords();

    return <span className="thoth-select">
        <select className="thoth-input thoth-md" aria-label={deck} title={deck} value={value}
            onChange={(e) => {
                const next = DeckKeys.find((v) => v === e.target.value) ?? value;
                fnKeep("deck", next);
                fnOnChange(next);
            }}
        >
            {DeckKeys.map((v) => <option key={v} value={v}>{decks[v].name}</option>)}
        </select>
        <Icon name="down" />
    </span>
}

export default DeckSelect;
