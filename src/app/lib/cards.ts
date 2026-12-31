// The Thoth deck has three Magi. Card 1 is 01.webp
export const CardCnt = 80;

export const fnCardImg = (card?: number): string => (
    `${process.env.NEXT_PUBLIC_BASE_PATH ?? "/"}img/thoth/${card === undefined ? "back" : `0${card}`.slice(-2)}.webp`
);
