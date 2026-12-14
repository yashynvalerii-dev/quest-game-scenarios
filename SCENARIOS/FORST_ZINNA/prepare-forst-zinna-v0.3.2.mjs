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
if (buildings.length < 3 || points.length < 2 || anomalies.length < 1) {
    throw new Error("Не хватает двух площадных зон, двух круглых зон или аномалии.");
}

const pools = {
    buildings: buildings.map(zone => zone.id),
    points: points.map(zone => zone.id),
    anomalies: anomalies.map(zone => zone.id)
};
const nicknames = ["Жмот", "Счётчик", "Мелочь", "Завсклад", "Пломба"]; // CATALOGS/stalker-npc-names.ru.json, trader
const hand = (id, title, tag, range) => ({id, title, icon: "📟", wear: "hand", sensor: {tag, range, label: "сигнал"}});
const instance = id => ({id: id + "-1", of: id, start: {where: "nowhere"}});
const command = (id, title) => ({id, title});
for (const zone of buildings) zone.commands = [command("unlock", "Взломать замок")];
for (const zone of points) {
    zone.sense = "fz-radio";
    zone.commands = [command("inspect", "Осмотреть маяк")];
    zone.states = {new: {cmds: {inspect: {hand: "fz-receiver", off: "Возьми приёмник в руку"}}}};
}
for (const zone of anomalies) {
    zone.sense = "fz-anomaly";
    zone.commands = [command("measure", "Измерить")];
    zone.states = {
        new: {cmds: {measure: {hand: "fz-detector", off: "Возьми детектор в руку"}}},
        done: {text: "Замер передан наставнику.", cmds: {measure: {off: "Замер уже записан"}}}
    };
}
const directions = ["север", "северо-восток", "восток", "юго-восток", "юг", "юго-запад", "запад", "северо-запад"];
const hints = Object.fromEntries(buildings.map(({id, place}) => [id, Object.fromEntries(points.map(point => {
    const north = (point.place.lat - place.lat) * 111195;
    const east = (point.place.lon - place.lon) * 111195 * Math.cos(place.lat * Math.PI / 180);
    const distance = Math.hypot(north, east);
    const direction = directions[(Math.round(Math.atan2(east, north) / (Math.PI / 4)) + 8) % 8];
    return [point.id, distance < 50 ? "Маяк совсем рядом с замком."
        : "От замка ориентир — " + direction + ", примерно " + Math.round(distance / 50) * 50 + " м."];
}))]));
// Prefixes, call signs and template from SCENARIOS/CATALOGS/stalker-point-names.ru.json.
const lessonNames = {"prefixes":{"cache":["Тайник","Укрытие для припасов"],"lock":["Замок"],"beacon":["Точка связи","Ретранслятор","Маяк"],"anomaly":["Точка замера","Контрольная метка"]},"callSigns":["Эхо","Рубеж","Просвет","Кромка","Перевал","Ветер","Иней","Сумрак","Волна","Тень","Кварц","Север"],"template":"{prefix} «{callSign}»"};
const q = {
    format: "quest-game/scenario", formatVersion: 2, id: "forst-zinna-tutorial",
    title: "Эхо периметра: четыре урока", status: "draft",
    settings: {...source.settings, mode: "self", scoring: "none", random: "run"},
    vars: [], participants: [], nodes: [], edges: [], zones,
    characters: ["Наставник", "Торговец"].map((title, i) => ({
        id: "NPC" + (i + 1), title, place: buildings[i].place, visible: false,
        commands: i === 0 ? [command("talk", "Поговорить")] : []
    })),
    items: [
        {id: "tour-note", title: "Полевая памятка", icon: "📄",
            text: "На карте ищи отмеченные места. На месте открой «Сейчас». Приборы бери в руку из «Рюкзака». Поручения остаются в «Дневнике»."},
        hand("fz-receiver", "Приёмник", "fz-radio", 2000),
        hand("fz-detector", "Детектор", "fz-anomaly", 200),
        ...["tour-note", "fz-receiver", "fz-detector"].map(instance)
    ],
    minigames: [{id: "fz-lock-net", kind: "net", title: "Контур учебного замка",
        rules: "Поворачивай плитки, пока все провода не соединятся с центром."}],
    script: {mode: "code", code: `var pools = ${JSON.stringify(pools)};
var nicknames = ${JSON.stringify(nicknames)};
var beaconHints = ${JSON.stringify(hints)};
var lessonNames = ${JSON.stringify(lessonNames)};
` + String.raw`function draw(values) {
    return values.splice(Math.floor(random() * values.length), 1)[0];
}

function drawLessonName(lesson, callSigns) {
    return lessonNames.template
        .replace("{prefix}", draw(lessonNames.prefixes[lesson].slice()))
        .replace("{callSign}", draw(callSigns));
}

function tell(id, title, text) {
    popup(id, text, {title: title, diary: true});
}

function radio(id, text) {
    tell(id, "Рация · " + get("mentorName"), text);
}

function reveal(zone, title) {
    zoneTitle(zone, title);
    enableZone(zone);
    showZone(zone);
}

function retire(zone) {
    hideZone(zone);
    disableZone(zone);
}

onStart(function () {
    var buildings = pools.buildings.slice();
    var points = pools.points.slice();
    var names = nicknames.slice();
    var camp = draw(buildings);
    var trader = draw(buildings);
    set("lockZone", draw(buildings));
    set("traderZone", trader);
    set("mentorName", draw(names));
    set("traderName", draw(names));
    set("cacheZone", draw(points));
    set("beaconZone", draw(points));
    set("anomalyZone", draw(pools.anomalies.slice()));
    var callSigns = lessonNames.callSigns.slice();
    set("cacheName", drawLessonName("cache", callSigns));
    set("lockName", drawLessonName("lock", callSigns));
    set("beaconName", drawLessonName("beacon", callSigns));
    set("anomalyName", drawLessonName("anomaly", callSigns));
    set("phase", "intro");

    pools.points.concat(pools.anomalies).forEach(function (zone) { disableZone(zone); });
    moveTo("NPC1", camp);
    moveTo("NPC2", trader);
    setCommand(camp, "unlock", {hidden: true});
    setCommand(trader, "unlock", {hidden: true});
    reveal(camp, "Стоянка наставника · " + get("mentorName"));
    show("NPC1");
    tell("fz-welcome", "Эхо периметра",
        "На карте отмечена стоянка наставника по кличке " + get("mentorName") +
        ". Подойди и выбери «Поговорить» на вкладке «Сейчас».");
});

onCommand("NPC1", "talk", function () {
    if (get("phase") !== "intro") {
        say("Поручение у тебя в дневнике. Следующее передам по рации.");
        return;
    }
    ask("fz-offer", "Зови меня " + get("mentorName") +
        ". Проведу тебя через четыре урока. Начнём с тайника. Готов?",
        ["Возьмусь", "Позже"], ["accept", "later"], {near: "NPC1"});
});

onAnswer("fz-offer", function (answer) {
    if (answer !== "accept" || get("phase") !== "intro") return;
    var cache = get("cacheZone");
    set("phase", "cache");
    setCommand(cache, "inspect", {hidden: true});
    reveal(cache, get("cacheName"));
    radio("fz-cache", "Урок 1 из 4. Место на карте: " + get("cacheName") + ". Подойди и открой «Сейчас». Внутри полевая памятка.");
});

function offerCache(zone) {
    if (get("phase") !== "cache" || get("cacheZone") !== zone || !inZone(zone)) return;
    ask("fz-search", "Обыскать учебный тайник?", ["Обыскать", "Позже"], ["search", "later"],
        {near: zone, button: "К тайнику"});
}

function revealBeacon() {
    var zone = get("beaconZone");
    if (get("phase") !== "beacon" || !inHand("fz-receiver") || !inZone(zone)) return;
    if (get("beaconFound")) return;
    set("beaconFound", true);
    reveal(zone, get("beaconName"));
}

pools.points.forEach(function (zone) {
    onEnter(zone, function () { offerCache(zone); revealBeacon(); });
    onCommand(zone, "inspect", function () {
        if (get("phase") !== "beacon" || zone !== get("beaconZone") ||
            !get("beaconFound") || !inHand("fz-receiver")) return;
        set("phase", "anomaly");
        retire(zone);
        give("fz-detector-1");
        reveal(get("anomalyZone"), get("anomalyName"));
        radio("fz-anomaly", "Маяк найден. Урок 4 из 4. Детектор в рюкзаке. Возьми его вместо приёмника, " +
            "найди на карте: " + get("anomalyName") + ". На месте нажми «Измерить».");
    });
});
onHand(function () { revealBeacon(); });

onAnswer("fz-search", function (answer) {
    var cache = get("cacheZone");
    if (answer !== "search" || get("phase") !== "cache" || !inZone(cache)) return;
    set("phase", "lock");
    give("tour-note-1");
    retire(cache);
    reveal(get("lockZone"), get("lockName"));
    radio("fz-lock", "Памятка у тебя в рюкзаке. Урок 2 из 4. Место на карте: " + get("lockName") + ". " +
        "На месте нажми «Взломать замок» и соедини провода. При отказе можно попробовать снова.");
});

pools.buildings.forEach(function (zone) {
    onCommand(zone, "unlock", function () {
        if (get("phase") !== "lock" || zone !== get("lockZone") || minigameOpen()) return;
        minigame("fz-lock-board", "fz-lock-net", "3x3", {
            leave: "warn", text: "Вернись к замку!", seconds: 30, zone: zone
        });
    });
});

onMinigameEnd("fz-lock-board", function (result) {
    if (get("phase") !== "lock") return;
    if (result !== "solved") {
        say("Взлом можно повторить у замка.");
        return;
    }
    var lock = get("lockZone");
    var beacon = get("beaconZone");
    set("phase", "beacon");
    retire(lock);
    enableZone(beacon);
    give("fz-receiver-1");
    radio("fz-beacon", "Замок открыт. Урок 3 из 4. Цель: " + get("beaconName") + ". Возьми настроенный приёмник из рюкзака. " +
        beaconHints[lock][beacon] + " Иди туда, где сигнал усиливается. Вблизи маяк появится на карте. " +
        "На месте нажми «Осмотреть маяк».");
});

pools.anomalies.forEach(function (zone) {
    onCommand(zone, "measure", function () {
        if (get("phase") !== "anomaly" || zone !== get("anomalyZone") || !inHand("fz-detector")) return;
        set("phase", "free");
        setZoneState(zone, "done");
        var name = get("traderName");
        reveal(get("traderZone"), "Стоянка торговца · " + name);
        show("NPC2");
        radio("fz-trader", "Замер принят. Все четыре урока пройдены. Отметил стоянку торговца по кличке " +
            name + ". На этом обучение закончено. Можно свободно осмотреть район.");
    });
});

["fz-welcome", "fz-cache", "fz-lock", "fz-beacon", "fz-anomaly", "fz-trader"].forEach(function (id) {
    onClose(id, function () { tabHint("map"); });
});
`}
};
writeFileSync(output, JSON.stringify(q, null, 2) + "\n", {flag: "wx"});
console.log(`Готов черновик. Пулы: ${buildings.length} контуров, ${points.length} точек, ${anomalies.length} аномалии.`);
