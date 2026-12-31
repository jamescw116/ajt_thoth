import type { TDeckKey } from "./decks";

export type TSpread = {
    cnt: number
    , cols: number
    , rows: number
    // Columns and rows on a phone
    , narrow: [number, number]
    // Where each card lies, when they do not simply follow each other
    , fnAt?: (idx: number) => [number, number]
}

// The keys are in links that were shared, so they stay as they are
export const Spreads = {
    "Single": { cnt: 1, cols: 1, rows: 1, narrow: [1, 1] }
    , "Past-Present-Future": { cnt: 3, cols: 3, rows: 1, narrow: [3, 1] }
    , "Four-Elements": { cnt: 4, cols: 2, rows: 2, narrow: [2, 2] }
    , "Chakras": { cnt: 7, cols: 7, rows: 1, narrow: [3, 3] }
    , "Relationship": { cnt: 9, cols: 3, rows: 3, narrow: [3, 3] }
    , "Twelve-House": {
        cnt: 12, cols: 7, rows: 4, narrow: [3, 4]
        // From the left down and round to the right, as in a chart. A row is half a card high
        , fnAt: (idx: number) => [idx <= 6 ? idx : 12 - idx, 3 + (idx <= 3 ? idx : idx <= 9 ? 6 - idx : idx - 12)]
    }
    // As many as are picked
    , "Free": { cnt: 0, cols: 1, rows: 1, narrow: [1, 1] }
} satisfies Record<string, TSpread>;

export type TSpreadKey = keyof typeof Spreads;
export const SpreadKeys = Object.keys(Spreads) as Array<TSpreadKey>;

export type TReading = {
    id: number
    , spread: TSpreadKey
    , kind: TDeckKey
    // The cards of it, as they lie
    , deck: Array<number>
    , shown: boolean
    // How many cards are out in a free spread
    , picked: number
}

/** Columns and rows, on a wide page and on a phone. */
export const fnShape = ({ spread, picked }: TReading): { cols: number, rows: number, colsNarrow: number, rowsNarrow: number } => {
    if (spread !== "Free") {
        const { cols, rows, narrow } = Spreads[spread];
        return { cols, rows, colsNarrow: narrow[0], rowsNarrow: narrow[1] };
    }

    const cnt = Math.max(picked, 1);
    const cols = Math.min(cnt, Math.max(3, Math.ceil(Math.sqrt(cnt * 2.6))));
    const colsNarrow = cnt === 1 ? 1 : cnt <= 4 ? 2 : 3;
    return { cols, rows: Math.ceil(cnt / cols), colsNarrow, rowsNarrow: Math.ceil(cnt / colsNarrow) };
}
