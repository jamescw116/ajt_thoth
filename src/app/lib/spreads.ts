export type TSpread = {
    title: string
    , names: Array<string>
    // Shorter names for under the cards, where there is little room
    , shorts?: Array<string>
    , cols: number
    , rows: number
    // Columns and rows on a phone
    , narrow: [number, number]
    // Where each card lies, when they do not simply follow each other
    , fnAt?: (idx: number) => [number, number]
}

const fnTimes = (who: Array<string>) => ["Past", "Present", "Future"].flatMap((time) => who.map((w) => `${w} · ${time}`));

// The keys are in links that were shared, so they stay as they are
export const Spreads = {
    "Single": { title: "Single card", names: ["Card"], cols: 1, rows: 1, narrow: [1, 1] }
    , "Past-Present-Future": { title: "Past, present, future", names: ["Past", "Present", "Future"], cols: 3, rows: 1, narrow: [3, 1] }
    , "Four-Elements": { title: "Four elements", names: ["Fire", "Water", "Wind", "Earth"], cols: 2, rows: 2, narrow: [2, 2] }
    , "Chakras": {
        title: "Chakras"
        , names: ["Sahasrara", "Ajna", "Vishuddha", "Anahata", "Manipura", "Svadhishthana", "Muladhara"]
        , cols: 7, rows: 1, narrow: [3, 3]
    }
    , "Relationship": {
        title: "Relationship"
        , names: fnTimes(["A", "Relationship", "B"]), shorts: fnTimes(["A", "Rel.", "B"])
        , cols: 3, rows: 3, narrow: [3, 3]
    }
    , "Twelve-House": {
        title: "Twelve houses"
        , names: Array.from({ length: 12 }, (_, i) => `House ${i + 1}`)
        , cols: 7, rows: 4, narrow: [3, 4]
        // From the left down and round to the right, as in a chart. A row is half a card high
        , fnAt: (idx: number) => [idx <= 6 ? idx : 12 - idx, 3 + (idx <= 3 ? idx : idx <= 9 ? 6 - idx : idx - 12)]
    }
    , "Free": { title: "Free", names: [], cols: 1, rows: 1, narrow: [1, 1] }
} satisfies Record<string, TSpread>;

export type TSpreadKey = keyof typeof Spreads;
export const SpreadKeys = Object.keys(Spreads) as Array<TSpreadKey>;

export type TReading = {
    id: number
    , spread: TSpreadKey
    , deck: Array<number>
    , shown: boolean
    // How many cards are out in a free spread
    , picked: number
}

export type TPlace = { name: string, short: string, card: number }

/** The cards of a reading with their places. */
export const fnPlaces = ({ spread, deck, picked }: TReading): Array<TPlace> => {
    const { names, shorts }: TSpread = Spreads[spread];

    return spread === "Free"
        ? deck.slice(0, picked).map((card, i) => ({ name: `${i + 1}`, short: `${i + 1}`, card }))
        : names.map((name, i) => ({ name, short: shorts?.[i] ?? name, card: deck[i] }));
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
