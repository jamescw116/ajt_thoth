// Card 1 of a deck is 01.webp. The Thoth deck has three Magi, so it has 80 cards.
// A reversed card is its number below zero, in a deck as in a link; the Thoth deck is read without.
// The keys are in links that were shared, so they stay as they are
export const Decks = {
    "thoth": { cnt: 80, width: 344, height: 512, reversible: false }
    , "rider": { cnt: 78, width: 440, height: 766, reversible: true }
};

export type TDeckKey = keyof typeof Decks;
export const DeckKeys = Object.keys(Decks) as Array<TDeckKey>;

export const fnCardImg = (deck: TDeckKey, card?: number): string => (
    `${process.env.NEXT_PUBLIC_BASE_PATH ?? "/"}img/${deck}/${card === undefined ? "back" : `0${card}`.slice(-2)}.webp`
);
