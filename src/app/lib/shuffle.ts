import { CardCnt } from "./cards";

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

const fnShuffleOverhand = (oDeck: Array<number>): Array<number> => {
    const cutAt = Math.floor(Math.random() * oDeck.length);

    return oDeck.slice(cutAt).concat(oDeck.slice(0, cutAt));
}

export const fnShuffle = (oDeck: Array<number>, riffle: number = 10, overhand: number = 5, overall: number = 10): Array<number> => {
    let nDeck = [...oDeck];

    for (let i = 0; i < overall; i++) {
        for (let j = 0; j < riffle; j++) {
            nDeck = [...fnShuffleRiffle(nDeck)];
        }

        for (let k = 0; k < overhand; k++) {
            nDeck = [...fnShuffleOverhand(nDeck)];
        }
    }

    return nDeck
}

export const fnNewDeck = (): Array<number> => fnShuffle(Array.from({ length: CardCnt }, (_, i) => i + 1));
