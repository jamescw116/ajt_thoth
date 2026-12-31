// In the order of the pictures: card 1 is 01.webp. The Thoth deck has three Magi
export const CardName = [
    "The Fool", "The Magus", "The Magus", "The Magus"
    , "The Priestess", "The Empress", "The Emperor", "The Hierophant"
    , "The Lovers", "The Chariot", "Adjustment", "The Hermit", "Fortune"

    , "Lust", "The Hanged Man", "Death", "Art", "The Devil"
    , "The Tower", "The Star", "The Moon", "The Sun", "The Aeon", "The Universe"

    , "Ace of Wands", "Two of Wands", "Three of Wands", "Four of Wands", "Five of Wands"
    , "Six of Wands", "Seven of Wands", "Eight of Wands", "Nine of Wands", "Ten of Wands"
    , "Princess of Wands", "Prince of Wands", "Queen of Wands", "Knight of Wands"

    , "Ace of Cups", "Two of Cups", "Three of Cups", "Four of Cups", "Five of Cups"
    , "Six of Cups", "Seven of Cups", "Eight of Cups", "Nine of Cups", "Ten of Cups"
    , "Princess of Cups", "Prince of Cups", "Queen of Cups", "Knight of Cups"

    , "Ace of Swords", "Two of Swords", "Three of Swords", "Four of Swords", "Five of Swords"
    , "Six of Swords", "Seven of Swords", "Eight of Swords", "Nine of Swords", "Ten of Swords"
    , "Princess of Swords", "Prince of Swords", "Queen of Swords", "Knight of Swords"

    , "Ace of Disks", "Two of Disks", "Three of Disks", "Four of Disks", "Five of Disks"
    , "Six of Disks", "Seven of Disks", "Eight of Disks", "Nine of Disks", "Ten of Disks"
    , "Princess of Disks", "Prince of Disks", "Queen of Disks", "Knight of Disks"
];

export const fnCardName = (card: number): string => CardName[card - 1];

export const fnCardImg = (card?: number): string => (
    `${process.env.NEXT_PUBLIC_BASE_PATH ?? "/"}img/thoth/${card === undefined ? "back" : `0${card}`.slice(-2)}.webp`
);
