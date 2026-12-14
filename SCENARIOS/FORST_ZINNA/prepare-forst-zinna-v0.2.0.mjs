import {readFileSync, writeFileSync} from "node:fs";

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error("Укажите путь экспорта и нового JSON.");

function readExport(path) {
    const source = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
    if (source.trimStart().startsWith("{")) return JSON.parse(source);
    const section = source.match(/^### Зоны: \d+\r?\n([\s\S]*?)(?=^### Персонажи:)/m);
    const settings = source.match(/^Настройки: (\{.*\})\r?$/m);
    if (!section || !settings) throw new Error("Нужен JSON квеста или текст «Скопировать для сценариста».");
    return {
        settings: JSON.parse(settings[1]),
        zones: section[1].split(/\r?\n/).filter(line => line.startsWith("- {"))
            .map(line => JSON.parse(line.slice(2).split(/(?<=\})\s+·/)[0]))
    };
}

const source = readExport(input);
if (!source.settings?.areas?.includes("full-forst-zinna") || !Array.isArray(source.zones)) {
    throw new Error("Нужен экспорт местности full-forst-zinna с зонами.");
}
const zones = source.zones.map(({id, title, place}) => ({id, title, place, visible: false}));
const ordinary = zones.filter(zone => /^Зона \d+$/.test(zone.title));
const buildings = ordinary.filter(zone => zone.place?.kind === "object" && zone.place.shape?.type === "area");
const points = ordinary.filter(zone => zone.place?.kind === "circle");
const anomalies = zones.filter(zone => /^Anomaly[123]$/.test(zone.title));
if (buildings.length < 2 || points.length < 2 || anomalies.length < 1) {
    throw new Error("Не хватает двух площадных зон, двух круглых зон или аномалии.");
}

const pools = {
    buildings: buildings.map(zone => zone.id),
    points: points.map(zone => zone.id),
    anomalies: anomalies.map(zone => zone.id)
};
const nicknames = ["Жмот", "Счётчик", "Мелочь", "Завсклад", "Пломба"]; // CATALOGS/stalker-npc-names.ru.json, trader
const q = {
    format: "quest-game/scenario", formatVersion: 2, id: "forst-zinna-first-cache-pools",
    title: "Эхо периметра: первый тайник (розыгрыш)", status: "draft",
    settings: {...source.settings, mode: "self", scoring: "none", random: "run"},
    vars: [], participants: [], nodes: [], edges: [], zones,
    characters: [{id: "NPC1", title: "Торговец", place: buildings[0].place,
        visible: false, commands: [{id: "talk", title: "Поговорить"}]}],
    items: [
        {id: "tour-note", title: "Полевая памятка", icon: "📄",
            text: "Отмеченные места ищи на карте. На месте открой «Сейчас». Находки — в «Рюкзаке», записи — в «Дневнике»."},
        {id: "tour-note-1", of: "tour-note", start: {where: "nowhere"}}
    ],
    script: {mode: "code", code: `var pools = ${JSON.stringify(pools)};
var nicknames = ${JSON.stringify(nicknames)};

function draw(values) {
    return values.splice(Math.floor(random() * values.length), 1)[0];
}

function tell(id, title, text) {
    popup(id, text, {title: title, diary: true});
}

onStart(function () {
    var buildings = pools.buildings.slice();
    var points = pools.points.slice();
    var camp = draw(buildings);
    var nick = draw(nicknames.slice());
    set("campZone", camp);
    set("traderName", nick);
    set("cacheZone", draw(points));
    set("lockZone", draw(buildings));
    set("beaconZone", draw(points));
    set("anomalyZone", draw(pools.anomalies.slice()));
    set("phase", "intro");

    moveTo("NPC1", camp);
    zoneTitle(camp, "Стоянка: " + nick);
    showZone(camp);
    show("NPC1");
    tell("fz-welcome", "Эхо периметра",
        "На карте отмечена стоянка торговца. Подойди и выбери «Поговорить» на вкладке «Сейчас»." +
        "\\n\\n💭 Пришла мысль\\nОткрою карту и найду торговца.");
});
onClose("fz-welcome", function () { tabHint("map"); });

onCommand("NPC1", "talk", function () {
    var phase = get("phase");
    if (phase === "intro") {
        ask("fz-offer", "Зови меня " + get("traderName") +
            ". Для начала найди отмеченный тайник. Там полевая памятка. Возьмёшься?",
            ["Возьмусь", "Позже"], ["accept", "later"], {near: "NPC1"});
    } else if (phase === "search") {
        say("Тайник уже отмечен. На месте открой «Сейчас» и выбери «Обыскать».");
    } else {
        say("Памятка у тебя. Первый урок пройден.");
    }
});

onAnswer("fz-offer", function (answer) {
    if (answer !== "accept" || get("phase") !== "intro") return;
    var cache = get("cacheZone");
    set("phase", "search");
    zoneTitle(cache, "Учебный тайник");
    showZone(cache);
    tell("fz-go-cache", get("traderName"), "Отметил тайник. Подойди к нему и открой «Сейчас».");
    offerCache(cache);
});
onClose("fz-go-cache", function () { tabHint("map"); });

function offerCache(zone) {
    if (get("phase") !== "search" || get("cacheZone") !== zone || !inZone(zone)) return;
    ask("fz-search", "У тайника. Обыскать?", ["Обыскать", "Позже"], ["search", "later"],
        {near: zone, button: "К тайнику"});
}
pools.points.forEach(function (zone) {
    onEnter(zone, function () { offerCache(zone); });
});

onAnswer("fz-search", function (answer) {
    var cache = get("cacheZone");
    if (answer !== "search" || get("phase") !== "search" || !inZone(cache)) return;
    set("phase", "done");
    give("tour-note-1");
    hideZone(cache);
    tell("fz-found", "Первый урок пройден",
        "Полевая памятка теперь в рюкзаке. К торговцу возвращаться не нужно." +
        "\\n\\n💭 Пришла мысль\\nОткрою рюкзак и прочитаю памятку.");
});
onClose("fz-found", function () { tabHint("bag"); });\n`}
};
writeFileSync(output, JSON.stringify(q, null, 2) + "\n", {flag: "wx"});
console.log(`Готов черновик: ${output}. Пулы: ${buildings.length} контуров, ${points.length} точек, ${anomalies.length} аномалии.`);
