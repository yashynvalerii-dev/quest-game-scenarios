import {readFileSync, writeFileSync} from "node:fs";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
    throw new Error("Укажите экспорт квеста и путь нового JSON.");
}
const source = readFileSync(input, "utf8").replace(/^\uFEFF/, "");
const code = readFileSync(new URL("./stalker-novice-v0.1.0.js", import.meta.url), "utf8");

function fromReport(text) {
    const section = text.match(/^### Зоны: 70\r?\n([\s\S]*?)(?=^### Персонажи:)/m);
    const settings = text.match(/^Настройки: (\{.*\})\r?$/m);
    if (!section || !settings) throw new Error("Нужен экспорт «Скопировать для сценариста» с 70 зонами.");
    const zones = section[1].split(/\r?\n/).filter(line => line.startsWith("- {"))
        .map(line => JSON.parse(line.slice(2).split(/(?<=\})\s+·/)[0]));
    return {
        format: "quest-game/scenario", formatVersion: 2, id: "stalker-novice",
        status: "draft", settings: JSON.parse(settings[1]), zones, vars: [],
        nodes: [], edges: [], participants: []
    };
}

const quest = source.trimStart().startsWith("{") ? JSON.parse(source) : fromReport(source);
if (quest.format !== "quest-game/scenario" || quest.formatVersion !== 2 ||
    quest.zones?.length !== 70 || Array.from({length: 70}, (_, i) => "zone" + (i + 1))
        .some(id => !quest.zones.find(zone => zone.id === id))) {
    throw new Error("Нужен черновик формата 2 с зонами zone1–zone70.");
}
if (["characters", "items", "minigames", "nodes", "activities"].some(key => quest[key]?.length) ||
    quest.script?.code?.trim() || quest.zones.some(zone => zone.states || zone.commands?.length)) {
    throw new Error("Этот экспорт уже содержит игровую логику или объекты. Возьмите исходный черновик с зонами.");
}

const terminal = {
    commands: [
        {id: "install", title: "Установить компоненты"},
        {id: "hack", title: "Взломать"},
        {id: "safe", title: "Открыть сейф"}
    ],
    states: {
        new: {
            label: "Заперто",
            text: "Дверь лаборатории заперта. Замку нужны катушка, реле и предохранитель.",
            cmds: {install: {off: "Нужны три компонента"}, hack: {off: "Установите компоненты"}, safe: "hidden"}
        },
        active: {
            label: "Готов к взлому", text: "Компоненты установлены. Восстанови контур замка.",
            cmds: {install: "hidden", hack: "on", safe: "hidden"}
        },
        done: {
            label: "Дверь открыта", text: "Проход разблокирован. В лаборатории есть сейф с оборудованием.",
            cmds: {install: "hidden", hack: {off: "Уже взломан"}, safe: "on"}
        }
    }
};

const anomaly = {
    commands: [{id: "measure", title: "Измерить"}],
    states: {
        new: {
            label: "Не измерено", text: "Здесь можно снять показания аномалии.",
            cmds: {measure: {off: "Нужен исправный детектор"}}
        },
        active: {
            label: "Готово к замеру", text: "Детектор готов. Сними показания.",
            cmds: {measure: "on"}
        },
        done: {
            label: "Измерено", text: "Показания записаны. Отнеси их Учёному.",
            cmds: {measure: {off: "Замер уже записан"}}
        }
    }
};

for (const zone of quest.zones) {
    const n = Number(zone.id.slice(4));
    zone.visible = false;
    if (n <= 8) Object.assign(zone, structuredClone(terminal));
    if (n >= 68) Object.assign(zone, structuredClone(anomaly));
}

quest.title = "Сталкер новичок";
quest.status = "draft";
quest.settings = {...quest.settings, random: "run", scoring: "fixed"};
quest.characters = [
    {id: "stalker-trader", title: "Торговец", icon: "🧑"},
    {id: "stalker-scientist", title: "Учёный", icon: "🔬"}
].map(character => ({
    ...character, visible: false, place: structuredClone(quest.zones.find(z => z.id === "zone1").place),
    commands: [{id: "talk", title: "Поговорить"}]
}));
quest.items = [
    ["door-coil", "Катушка замка"], ["door-relay", "Реле"], ["door-fuse", "Предохранитель"],
    ["probe-sensor", "Датчик"], ["probe-power", "Блок питания"], ["probe-board", "Плата обработки"],
    ["broken-probe", "Неисправный детектор"], ["working-probe", "Рабочий детектор"]
].flatMap(([id, title]) => [
    {id: id + "-class", title, icon: "🔧", ...(id === "broken-probe"
        ? {commands: [{id: "repair", title: "Починить и откалибровать"}]} : {})},
    {id, of: id + "-class", start: {where: "nowhere"}}
]);
quest.minigames = [
    {id: "lock-net", kind: "net", title: "Восстанови контур замка",
        rules: "Поверни плитки и соедини все участки замка с центральным узлом."},
    {id: "probe-net", kind: "net", title: "Откалибруй детектор",
        rules: "Соедини датчик, питание и схему обработки с центральным узлом, повернув плитки."}
];
quest.script = {mode: "code", code};
writeFileSync(output, JSON.stringify(quest, null, 2) + "\n", {flag: "wx"});
console.log("Готов черновик для импорта:", output);
