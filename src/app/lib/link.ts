import { DeckKeys, Decks } from "./decks";
import { fnNewDeck } from "./shuffle";
import { SpreadKeys, Spreads, TReading } from "./spreads";

/** The address that shows a reading again. */
export const fnLink = (reading: TReading): string => (
    `${window.location.origin}${window.location.pathname}`
    + `?s=${reading.spread}`
    + `&d=${reading.deck.slice(0, reading.spread === "Free" ? reading.picked : Spreads[reading.spread].cnt).join(",")}`
    + `&p=${reading.picked}`
    // Links from before there was a choice have no deck, and are of the first
    + (reading.kind === DeckKeys[0] ? "" : `&k=${reading.kind}`)
);

/** The reading of such an address, or nothing when it cannot be one. */
export const fnFromLink = (params: { get: (name: string) => string | null }): TReading | undefined => {
    const spread = SpreadKeys.find((key) => key === params.get("s"));
    const kind = params.get("k") === null ? DeckKeys[0] : DeckKeys.find((key) => key === params.get("k"));
    const cards = (params.get("d") ?? "").split(",").map(Number);

    if (spread === undefined || kind === undefined || cards.some((card) => !Number.isInteger(card) || card === 0 || Math.abs(card) > Decks[kind].cnt || (card < 0 && !Decks[kind].reversible))
        || new Set(cards.map(Math.abs)).size !== cards.length || cards.length < Spreads[spread].cnt
    ) {
        return undefined;
    }

    const picked = Number(params.get("p"));

    return {
        id: 0
        , spread
        , kind
        // The rest of the deck comes after them
        , deck: [...cards, ...fnNewDeck(kind).filter((card) => !cards.includes(card) && !cards.includes(-card))]
        , shown: true
        , picked: spread !== "Free" ? 0 : picked >= 1 && picked <= cards.length ? Math.floor(picked) : cards.length
    };
}
