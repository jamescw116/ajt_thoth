"use client"

import { fnKeep, fnRecall } from "../lib/memory";
import { useWords } from "../lib/words";
import Icon from "./Icon";

export const Schemes = ["system", "light", "dark"] as const;
export type TScheme = typeof Schemes[number];

const Look = { system: "screen", light: "sun", dark: "moon" } as const;

export const fnLoadScheme = (): TScheme => Schemes.find((v) => v === fnRecall("scheme")) ?? "system";

const SchemeButton: React.FC<{ value: TScheme, fnOnChange: (scheme: TScheme) => void }> = ({ value, fnOnChange }) => {
    const label = useWords().scheme[value];

    return <button type="button" className="thoth-button thoth-button-quiet thoth-md thoth-icon-button" aria-label={label} title={label}
        onClick={() => {
            const next = Schemes[(Schemes.indexOf(value) + 1) % Schemes.length];
            fnKeep("scheme", next);
            fnOnChange(next);
        }}
    ><Icon name={Look[value]} /></button>
}

export default SchemeButton;
