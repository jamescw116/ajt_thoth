"use client"

import Icon from "./Icon";

export const Schemes = ["system", "light", "dark"] as const;
export type TScheme = typeof Schemes[number];

const Look = { system: ["screen", "as the system"], light: ["sun", "light"], dark: ["moon", "dark"] } as const;

// It is only forgotten when the browser does not allow to keep it
export const fnLoadScheme = (): TScheme => {
    try {
        return Schemes.find((v) => v === localStorage.getItem("thoth.scheme")) ?? "system";
    }
    catch {
        return "system";
    }
}

const SchemeButton: React.FC<{ value: TScheme, fnOnChange: (scheme: TScheme) => void }> = ({ value, fnOnChange }) => {
    const label = `Light or dark: ${Look[value][1]}`;

    return <button type="button" className="thoth-button thoth-button-quiet thoth-md thoth-icon-button" aria-label={label} title={label}
        onClick={() => {
            const next = Schemes[(Schemes.indexOf(value) + 1) % Schemes.length];
            try { localStorage.setItem("thoth.scheme", next); } catch { /* See above */ }
            fnOnChange(next);
        }}
    ><Icon name={Look[value][0]} /></button>
}

export default SchemeButton;
