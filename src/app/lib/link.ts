import { CardName, fnCardName } from "./cards";
import { fnNewDeck } from "./shuffle";
import { fnPlaces, SpreadKeys, Spreads, TReading } from "./spreads";

/** The address that shows a reading again. */
export const fnLink = (reading: TReading): string => (
    `${window.location.origin}${window.location.pathname}`
    + `?s=${reading.spread}`
    + `&d=${fnPlaces(reading).map(({ card }) => card).join(",")}`
    + `&p=${reading.picked}`
);

/** The reading of such an address, or nothing when it cannot be one. */
export const fnFromLink = (params: { get: (name: string) => string | null }): TReading | undefined => {
    const spread = SpreadKeys.find((key) => key === params.get("s"));
    const cards = (params.get("d") ?? "").split(",").map(Number);

    if (spread === undefined || cards.some((card) => !Number.isInteger(card) || card < 1 || card > CardName.length)
        || new Set(cards).size !== cards.length || cards.length < Spreads[spread].names.length
    ) {
        return undefined;
    }

    const picked = Number(params.get("p"));

    return {
        id: 0
        , spread
        // The rest of the deck comes after them
        , deck: [...cards, ...fnNewDeck().filter((card) => !cards.includes(card))]
        , shown: true
        , picked: spread !== "Free" ? 0 : picked >= 1 && picked <= cards.length ? Math.floor(picked) : cards.length
    };
}

/** The reading in words, to ask somebody or an AI about it. */
export const fnText = (reading: TReading): string => {
    const places = fnPlaces(reading);

    return [
        `Thoth Tarot - ${Spreads[reading.spread].title} (${places.length} card${places.length === 1 ? "" : "s"})`
        , ""
        , ...places.map(({ name, card }) => `${name}: ${fnCardName(card)}`)
    ].join("\n");
}
