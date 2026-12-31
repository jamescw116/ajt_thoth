import { Decks, TDeckKey } from "./decks";

const fnShuffleRiffle = (oDeck: Array<number>): Array<number> => {
    const dkLenDec = Math.floor(oDeck.length / 10);
    const lLen = Math.floor(oDeck.length / 2) + (Math.floor(Math.random() * dkLenDec) - dkLenDec);
    const rLen = oDeck.length - lLen;

    let lPos = 0;
    let rPos = 0;
    let lr = "";

    const nDeck: Array<number> = new Array(oDeck.length);

    for (let i = 0; i < oDeck.length; i++) {
        lr = "";

        if (Math.floor(Math.random() * 2) == 1) {
            lr = (lPos < lLen ? "l" : "r");
        }
        else {
            lr = (rPos < rLen ? "r" : "l");
        }

        switch (lr) {
            case "l":
                nDeck[i] = oDeck[lPos];
                lPos = lPos + 1;
                break;

            case "r":
                nDeck[i] = oDeck[lLen + rPos];
                rPos = rPos + 1;
                break;
        }
    }

    return nDeck;
}

// With `turn`, every second time or so the cards in the hand are turned round before they go under the others.
// The riffles between spread them, so in the end each card is reversed as often as not, whatever the others are
const fnShuffleOverhand = (oDeck: Array<number>, turn: boolean): Array<number> => {
    const cutAt = Math.floor(Math.random() * oDeck.length);
    const hand = oDeck.slice(0, cutAt);

    return oDeck.slice(cutAt).concat(turn && Math.random() < 0.5 ? hand.map((card) => -card) : hand);
}

export const fnShuffle = (oDeck: Array<number>, turn: boolean, riffle: number = 10, overhand: number = 5, overall: number = 10): Array<number> => {
    let nDeck = [...oDeck];

    for (let i = 0; i < overall; i++) {
        for (let j = 0; j < riffle; j++) {
            nDeck = [...fnShuffleRiffle(nDeck)];
        }

        for (let k = 0; k < overhand; k++) {
            nDeck = [...fnShuffleOverhand(nDeck, turn)];
        }
    }

    return nDeck
}

export const fnNewDeck = (kind: TDeckKey): Array<number> => (
    fnShuffle(Array.from({ length: Decks[kind].cnt }, (_, i) => i + 1), Decks[kind].reversible)
);
