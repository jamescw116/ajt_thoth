import { createContext, useContext } from "react";

import { Decks, TDeckKey } from "./decks";
import { fnRecall } from "./memory";
import type { TReading, TSpreadKey } from "./spreads";

export const Langs = ["zh-Hant", "zh-Hans", "en"] as const;
export type TLang = typeof Langs[number];

type TWords = {
    lang: string, language: string
    , scheme: { system: string, light: string, dark: string }
    , deck: string, spread: string, any: string
    , draw: string, drawAgain: string, drawCard: string, show: string, shuffle: string, shuffled: string
    , reading: string, readings: string, cards: string, text: string, previous: string, next: string
    , empty: string, faceDown: string, stillDown: string
    , previousCard: string, nextCard: string, close: string
    , copy: string, copyText: string, copied: string, copyFailed: string
    , share: string, shareTitle: string, shareHint: string, link: string, newTab: string
    , fnHeading: (deck: string, spread: string, cnt: number) => string
    , fnLine: (place: string, card: string) => string
    , upright: string, reversed: string, reversedShort: string
    , fnWay: (card: string, way: string) => string
    , titles: Record<TSpreadKey, string>
    , names: Record<Exclude<TSpreadKey, "Free">, Array<string>>
    // Shorter names for under the cards, where there is little room
    , shorts?: Partial<Record<TSpreadKey, Array<string>>>
    // The name of a deck to choose it by, its name in full, and its cards in the order of the pictures
    , decks: Record<TDeckKey, { name: string, full: string, cards: Array<string> }>
}

const fnTimes = (who: Array<string>, times: Array<string>) => times.flatMap((time) => who.map((w) => `${w} · ${time}`));
const fnSuits = (suits: Array<string>, ranks: Array<string>, fnName: (suit: string, rank: string) => string) => (
    suits.flatMap((suit) => ranks.map((rank) => fnName(suit, rank)))
);

const HantTimes = ["過去", "現在", "未來"];
const HansTimes = ["过去", "现在", "未来"];
const Pips = ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const Han = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

export const Words: Record<TLang, TWords> = {
    "zh-Hant": {
        lang: "繁體中文", language: "語言"
        , scheme: { system: "深淺色：跟隨系統", light: "深淺色：淺色", dark: "深淺色：深色" }
        , deck: "牌組", spread: "牌陣", any: "不限"
        , draw: "抽牌", drawAgain: "再抽一次", drawCard: "抽一張", show: "揭牌", shuffle: "洗牌", shuffled: "已洗牌"
        , reading: "檢視內容", readings: "抽牌紀錄", cards: "牌面", text: "文字", previous: "上一次", next: "下一次"
        , empty: "每次抽一張，張數不限，抽好後一併揭開。", faceDown: "未揭開", stillDown: "牌仍未揭開。"
        , previousCard: "上一張", nextCard: "下一張", close: "關閉"
        , copy: "複製", copyText: "複製文字", copied: "已複製", copyFailed: "請自行選取文字複製"
        , share: "分享", shareTitle: "分享這次抽牌", shareHint: "開啟連結的人會看到相同的牌。", link: "連結", newTab: "在新分頁開啟"
        , fnHeading: (deck, spread, cnt) => `${deck} - ${spread}（${cnt} 張）`
        , fnLine: (place, card) => `${place}：${card}`
        , upright: "正位", reversed: "逆位", reversedShort: "逆位"
        , fnWay: (card, way) => `${card}・${way}`
        , titles: {
            "Single": "單張", "Past-Present-Future": "過去、現在、未來", "Four-Elements": "四元素", "Chakras": "脈輪"
            , "Relationship": "關係", "Twelve-House": "十二宮", "Free": "自由抽牌"
        }
        , names: {
            "Single": ["牌"]
            , "Past-Present-Future": HantTimes
            , "Four-Elements": ["火", "水", "風", "土"]
            , "Chakras": ["頂輪", "眉心輪", "喉輪", "心輪", "太陽神經叢", "臍輪", "海底輪"]
            , "Relationship": fnTimes(["A", "關係", "B"], HantTimes)
            , "Twelve-House": Han.map((n) => `第${n}宮`)
        }
        , decks: {
            "thoth": {
                name: "托特", full: "托特塔羅"
                , cards: [
                    "愚者", "魔術師", "魔術師", "魔術師", "女祭司", "女皇", "皇帝", "教皇", "戀人", "戰車", "調節", "隱士", "命運之輪"
                    , "慾望", "倒吊人", "死神", "藝術", "惡魔", "高塔", "星星", "月亮", "太陽", "新紀元", "宇宙"
                    , ...fnSuits(["權杖", "聖杯", "寶劍", "圓盤"], ["王牌", ...Han.slice(1, 10), "公主", "王子", "王后", "騎士"], (suit, rank) => `${suit}${rank}`)
                ]
            }
            , "rider": {
                name: "偉特", full: "偉特塔羅（Rider-Waite-Smith）"
                , cards: ["愚者", "魔術師", "女祭司", "女皇", "皇帝", "教皇", "戀人", "戰車", "力量", "隱士", "命運之輪"
                    , "正義", "倒吊人", "死神", "節制", "惡魔", "高塔", "星星", "月亮", "太陽", "審判", "世界"
                    , ...fnSuits(["權杖", "聖杯", "寶劍", "錢幣"], ["王牌", ...Han.slice(1, 10), "侍者", "騎士", "王后", "國王"], (suit, rank) => `${suit}${rank}`)
                ]
            }
        }
    }
    , "zh-Hans": {
        lang: "简体中文", language: "语言"
        , scheme: { system: "深浅色：跟随系统", light: "深浅色：浅色", dark: "深浅色：深色" }
        , deck: "牌组", spread: "牌阵", any: "不限"
        , draw: "抽牌", drawAgain: "再抽一次", drawCard: "抽一张", show: "揭牌", shuffle: "洗牌", shuffled: "已洗牌"
        , reading: "查看内容", readings: "抽牌记录", cards: "牌面", text: "文字", previous: "上一次", next: "下一次"
        , empty: "每次抽一张，张数不限，抽好后一并揭开。", faceDown: "未揭开", stillDown: "牌仍未揭开。"
        , previousCard: "上一张", nextCard: "下一张", close: "关闭"
        , copy: "复制", copyText: "复制文字", copied: "已复制", copyFailed: "请自行选取文字复制"
        , share: "分享", shareTitle: "分享这次抽牌", shareHint: "打开链接的人会看到相同的牌。", link: "链接", newTab: "在新标签页打开"
        , fnHeading: (deck, spread, cnt) => `${deck} - ${spread}（${cnt} 张）`
        , fnLine: (place, card) => `${place}：${card}`
        , upright: "正位", reversed: "逆位", reversedShort: "逆位"
        , fnWay: (card, way) => `${card}・${way}`
        , titles: {
            "Single": "单张", "Past-Present-Future": "过去、现在、未来", "Four-Elements": "四元素", "Chakras": "脉轮"
            , "Relationship": "关系", "Twelve-House": "十二宫", "Free": "自由抽牌"
        }
        , names: {
            "Single": ["牌"]
            , "Past-Present-Future": HansTimes
            , "Four-Elements": ["火", "水", "风", "土"]
            , "Chakras": ["顶轮", "眉心轮", "喉轮", "心轮", "太阳神经丛", "脐轮", "海底轮"]
            , "Relationship": fnTimes(["A", "关系", "B"], HansTimes)
            , "Twelve-House": Han.map((n) => `第${n}宫`)
        }
        , decks: {
            "thoth": {
                name: "托特", full: "托特塔罗"
                , cards: [
                    "愚者", "魔术师", "魔术师", "魔术师", "女祭司", "女皇", "皇帝", "教皇", "恋人", "战车", "调节", "隐士", "命运之轮"
                    , "欲望", "倒吊人", "死神", "艺术", "恶魔", "高塔", "星星", "月亮", "太阳", "新纪元", "宇宙"
                    , ...fnSuits(["权杖", "圣杯", "宝剑", "圆盘"], ["王牌", ...Han.slice(1, 10), "公主", "王子", "王后", "骑士"], (suit, rank) => `${suit}${rank}`)
                ]
            }
            , "rider": {
                name: "韦特", full: "韦特塔罗（Rider-Waite-Smith）"
                , cards: ["愚者", "魔术师", "女祭司", "女皇", "皇帝", "教皇", "恋人", "战车", "力量", "隐士", "命运之轮"
                    , "正义", "倒吊人", "死神", "节制", "恶魔", "高塔", "星星", "月亮", "太阳", "审判", "世界"
                    , ...fnSuits(["权杖", "圣杯", "宝剑", "钱币"], ["王牌", ...Han.slice(1, 10), "侍者", "骑士", "王后", "国王"], (suit, rank) => `${suit}${rank}`)
                ]
            }
        }
    }
    , "en": {
        lang: "English", language: "Language"
        , scheme: { system: "Light or dark: as the system", light: "Light or dark: light", dark: "Light or dark: dark" }
        , deck: "Deck", spread: "Spread", any: "any"
        , draw: "Draw", drawAgain: "Draw again", drawCard: "Draw a card", show: "Show", shuffle: "Shuffle", shuffled: "Shuffled"
        , reading: "Reading", readings: "Readings", cards: "Cards", text: "Text", previous: "Previous reading", next: "Next reading"
        , empty: "Draw one card at a time, as many as you like, then show them all.", faceDown: "face down", stillDown: "The cards still lie face down."
        , previousCard: "Previous card", nextCard: "Next card", close: "Close"
        , copy: "Copy", copyText: "Copy text", copied: "Copied", copyFailed: "Select the text to copy it"
        , share: "Share", shareTitle: "Share this reading", shareHint: "Whoever opens the link sees the same cards.", link: "Link", newTab: "Open in a new tab"
        , fnHeading: (deck, spread, cnt) => `${deck} - ${spread} (${cnt} card${cnt === 1 ? "" : "s"})`
        , fnLine: (place, card) => `${place}: ${card}`
        , upright: "upright", reversed: "reversed", reversedShort: "rev."
        , fnWay: (card, way) => `${card}, ${way}`
        , titles: {
            "Single": "Single card", "Past-Present-Future": "Past, present, future", "Four-Elements": "Four elements", "Chakras": "Chakras"
            , "Relationship": "Relationship", "Twelve-House": "Twelve houses", "Free": "Free"
        }
        , names: {
            "Single": ["Card"]
            , "Past-Present-Future": ["Past", "Present", "Future"]
            , "Four-Elements": ["Fire", "Water", "Wind", "Earth"]
            , "Chakras": ["Sahasrara", "Ajna", "Vishuddha", "Anahata", "Manipura", "Svadhishthana", "Muladhara"]
            , "Relationship": fnTimes(["A", "Relationship", "B"], ["Past", "Present", "Future"])
            , "Twelve-House": Han.map((_, i) => `House ${i + 1}`)
        }
        , shorts: { "Relationship": fnTimes(["A", "Rel.", "B"], ["Past", "Present", "Future"]) }
        , decks: {
            "thoth": {
                name: "Thoth", full: "Thoth Tarot"
                , cards: [
                    "The Fool", "The Magus", "The Magus", "The Magus", "The Priestess", "The Empress", "The Emperor", "The Hierophant"
                    , "The Lovers", "The Chariot", "Adjustment", "The Hermit", "Fortune", "Lust", "The Hanged Man", "Death", "Art", "The Devil"
                    , "The Tower", "The Star", "The Moon", "The Sun", "The Aeon", "The Universe"
                    , ...fnSuits(["Wands", "Cups", "Swords", "Disks"]
                        , [...Pips, "Princess", "Prince", "Queen", "Knight"]
                        , (suit, rank) => `${rank} of ${suit}`
                    )
                ]
            }
            , "rider": {
                name: "Rider", full: "Rider-Waite-Smith Tarot"
                , cards: ["The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor", "The Hierophant", "The Lovers"
                    , "The Chariot", "Strength", "The Hermit", "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance"
                    , "The Devil", "The Tower", "The Star", "The Moon", "The Sun", "Judgement", "The World"
                    , ...fnSuits(["Wands", "Cups", "Swords", "Pentacles"], [...Pips, "Page", "Knight", "Queen", "King"], (suit, rank) => `${rank} of ${suit}`)
                ]
            }
        }
    }
};

/** The one that was chosen, or that of the browser. */
export const fnFirstLang = (): TLang => {
    const kept = Langs.find((v) => v === fnRecall("lang"));
    if (kept) { return kept; }

    for (const tag of navigator.languages) {
        if (/^zh/i.test(tag)) { return /hans|-(cn|sg|my)\b/i.test(tag) ? "zh-Hans" : "zh-Hant"; }
        if (/^en/i.test(tag)) { return "en"; }
    }

    return "en";
}

export const LangContext = createContext<TLang>("en");
export const useWords = (): TWords => Words[useContext(LangContext)];

/** `cardName` is as short as can be, `fullName` also says that the card is reversed. */
export type TPlace = { name: string, short: string, card: number, reversed: boolean, cardName: string, fullName: string }

/** The cards of a reading with their places, in the words of a language. */
export const fnPlaces = ({ spread, kind, deck, picked }: TReading, { names, shorts, decks, reversed, fnWay }: TWords): Array<TPlace> => {
    const places = spread === "Free" ? Array.from({ length: picked }, (_, i) => `${i + 1}`) : names[spread];

    return places.map((name, i) => {
        const card = Math.abs(deck[i]);
        const cardName = decks[kind].cards[card - 1];

        return {
            name, short: shorts?.[spread]?.[i] ?? name, card, reversed: deck[i] < 0
            , cardName, fullName: deck[i] < 0 ? fnWay(cardName, reversed) : cardName
        };
    });
}

/** The reading in words, to ask somebody or an AI about it. */
export const fnText = (reading: TReading, words: TWords): string => {
    const places = fnPlaces(reading, words);
    // Said of every card, so that nobody has to guess about the others
    const fnFull = ({ card, reversed }: TPlace, { decks, upright, reversed: turned, fnWay }: TWords) => {
        const name = decks[reading.kind].cards[card - 1];
        return Decks[reading.kind].reversible ? fnWay(name, reversed ? turned : upright) : name;
    };

    return [
        words.fnHeading(words.decks[reading.kind].full, words.titles[reading.spread], places.length)
        , ""
        // The names in Chinese differ from book to book, so the one on the card stands beside it
        , ...places.map((place) => (
            words.fnLine(place.name, words === Words.en ? fnFull(place, words) : `${fnFull(place, words)}（${fnFull(place, Words.en)}）`)
        ))
    ].join("\n");
}
