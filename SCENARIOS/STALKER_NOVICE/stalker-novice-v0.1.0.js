// Сталкер новичок 0.1.0 · движок Quest Game v0.95.0.
var doorParts = ["door-coil", "door-relay", "door-fuse"];
var repairParts = ["probe-sensor", "probe-power", "probe-board"];
var partNames = {
    "door-coil": "Катушка замка",
    "door-relay": "Реле",
    "door-fuse": "Предохранитель",
    "probe-sensor": "Датчик",
    "probe-power": "Блок питания",
    "probe-board": "Плата обработки"
};

function draw(pool) {
    return pool.splice(Math.floor(random() * pool.length), 1)[0];
}

function message(id, title, text) {
    popup(id, text, {title: title, diary: true});
}

function collected(parts) {
    return parts.filter(function (id) { return has(id); }).length;
}

function consume(parts) {
    parts.forEach(function (id) { take(id); });
}

function reveal(zone, title) {
    zoneTitle(zone, title);
    enableZone(zone);
    showZone(zone);
}

function revealCaches(group, title) {
    for (var i = 0; i < 5; i++) {
        reveal(get(group + i), title + " " + (i + 1));
    }
}

function closeCaches(group) {
    for (var i = 0; i < 5; i++) {
        var zone = get(group + i);
        hideZone(zone);
        disableZone(zone);
    }
}

function updateRepairCommand() {
    if (!has("broken-probe")) return;

    var count = collected(repairParts);
    var stage = get("stalkerStage");
    if (stage === "parts" && count < repairParts.length) {
        setCommand("broken-probe", "repair", {
            enabled: false, reason: "Собрано деталей " + count + "/3"
        });
    } else if (!inZone(get("stalkerLab"))) {
        setCommand("broken-probe", "repair", {enabled: false, reason: "Вернись в лабораторию"});
    } else {
        setCommand("broken-probe", "repair", {enabled: true});
    }
}

function offerCache(zone) {
    var stage = get("stalkerStage");
    var group = stage === "door-parts" ? "lockCache" : stage === "parts" ? "repairCache" : "";
    if (!group || get("searched-" + zone)) return;

    for (var i = 0; i < 5; i++) {
        if (get(group + i) === zone) {
            ask("search-" + zone, "Обыскать тайник?", ["Обыскать", "Позже"],
                ["search", "later"], {near: zone, button: "К тайнику"});
            return;
        }
    }
}

function searchCache(zone, answer) {
    var stage = get("stalkerStage");
    if (answer !== "search" || !inZone(zone) || get("searched-" + zone) ||
        (stage !== "door-parts" && stage !== "parts")) return;

    set("searched-" + zone, true);
    hideZone(zone);
    disableZone(zone);
    var item = get("loot-" + zone);
    if (!item) {
        message("cache-empty", "Пустой тайник", "На дне только пыль. Эта наводка устарела.");
        return;
    }

    give(item);
    var parts = stage === "door-parts" ? doorParts : repairParts;
    var count = collected(parts);
    if (stage === "door-parts") {
        setCommand(get("stalkerLab"), "install", count === parts.length
            ? {enabled: true}
            : {enabled: false, reason: "Собрано компонентов " + count + "/3"});
    } else {
        updateRepairCommand();
    }
    message("cache-loot", "Тайник обыскан", "Найдено: " + partNames[item] + ". Собрано " +
        count + " из 3." + (count === parts.length ? "\n\n💭 Пришла мысль\nПора в лабораторию." : ""));
}

onStart(function () {
    var buildings = [];
    var caches = [];
    for (var n = 1; n <= 70; n++) {
        var zone = "zone" + n;
        hideZone(zone);
        disableZone(zone);
        if (n <= 8) buildings.push(zone);
        else if (n <= 67) caches.push(zone);
    }

    var trader = draw(buildings);
    var lab = draw(buildings);
    set("stalkerLab", lab);
    set("stalkerAnomaly", draw(["zone68", "zone69", "zone70"]));
    set("stalkerStage", "trader");
    for (var i = 0; i < 5; i++) {
        set("lockCache" + i, draw(caches));
        set("repairCache" + i, draw(caches));
    }
    ["lockCache", "repairCache"].forEach(function (group, index) {
        var slots = [0, 1, 2, 3, 4];
        var parts = index === 0 ? doorParts : repairParts;
        parts.forEach(function (id) { set("loot-" + get(group + draw(slots)), id); });
    });

    moveTo("stalker-trader", trader);
    moveTo("stalker-scientist", lab);
    show("stalker-trader");
    hide("stalker-scientist");
    reveal(trader, "Здание Торговца");
    ["install", "hack", "safe"].forEach(function (command) {
        setCommand(trader, command, {hidden: true});
    });
    message("stalker-welcome", "Сталкер новичок",
        "В этом районе ты впервые. На карте отмечено здание Торговца. Загляни туда за первым поручением.");
});

onClose("stalker-welcome", function () { tabHint("map"); });

onCommand("stalker-trader", "talk", function () {
    var stage = get("stalkerStage");
    if (stage === "trader") {
        ask("trader-job", "Учёный давно не выходил на связь. Зайди к нему и узнай, нужна ли помощь.",
            ["Возьмусь", "Позже"], ["accept", "later"]);
    } else if (stage === "reward") {
        set("stalkerStage", "free");
        points(100);
        message("stalker-reward", "Миссия выполнена",
            "Учёный уже передал, что замер удался. Твоя награда — 100 баллов. Дальше свободная игра.");
    } else if (stage === "free") {
        say("Торговец: Награду ты уже забрал. Удачи в Зоне.");
    } else {
        say("Торговец: Сначала разберись с поручением Учёного.");
    }
});

onAnswer("trader-job", function (answer) {
    if (answer !== "accept" || get("stalkerStage") !== "trader") return;
    set("stalkerStage", "scientist");
    reveal(get("stalkerLab"), "Лаборатория");
    show("stalker-scientist");
    tabHint("map");
});

onCommand("stalker-scientist", "talk", function () {
    var stage = get("stalkerStage");
    if (stage === "scientist") {
        set("stalkerStage", "door-parts");
        setCommand(get("stalkerLab"), "install", {enabled: false, reason: "Собрано компонентов 0/3"});
        revealCaches("lockCache", "Тайник замка");
        message("scientist-lock", "Учёный",
            "Дверь лаборатории заклинило. Нужны катушка, реле и предохранитель. " +
            "Я отметил пять тайников. Две наводки могут быть пустыми.");
    } else if (stage === "report") {
        set("stalkerStage", "reward");
        message("scientist-report", "Учёный",
            "Измерения приняты. Спасибо, теперь я смогу сравнить показания. Награду забери у Торговца.");
    } else if (stage === "parts" || stage === "calibrate") {
        say("Учёный: За ремонтом обращайся к детектору в рюкзаке. Калибровку можно повторить здесь.");
    } else {
        say("Учёный: Сверься с последней записью в дневнике.");
    }
});

onClose("scientist-lock", function () { tabHint("map"); });

for (var index = 1; index <= 8; index++) {
    (function (zone) {
        onEnter(zone, function () {
            if (zone === get("stalkerLab")) updateRepairCommand();
        });
        onExit(zone, function () {
            if (zone === get("stalkerLab")) updateRepairCommand();
        });
        onCommand(zone, "install", function () {
            if (zone !== get("stalkerLab") || get("stalkerStage") !== "door-parts" ||
                collected(doorParts) !== doorParts.length) return;
            consume(doorParts);
            closeCaches("lockCache");
            set("stalkerStage", "lock-ready");
            setZoneState(zone, "active");
        });
        onCommand(zone, "hack", function () {
            if (zone !== get("stalkerLab") || get("stalkerStage") !== "lock-ready" ||
                minigameOpen()) return;
            minigame("stalker-lock", "lock-net", "", {
                leave: "warn", text: "Вернись к замку!", seconds: 30, zone: zone
            });
        });
        onCommand(zone, "safe", function () {
            if (zone !== get("stalkerLab") || get("stalkerStage") !== "safe") return;
            set("stalkerStage", "parts");
            setCommand(zone, "safe", {enabled: false, reason: "Сейф уже открыт"});
            give("broken-probe");
            updateRepairCommand();
            revealCaches("repairCache", "Тайник запчастей");
            message("stalker-safe", "Сейф открыт",
                "В сейфе детектор с разбитым датчиком. Учёный отметил тайники с запчастями. " +
                "Собери датчик, блок питания и плату, затем вернись сюда.");
        });
    })("zone" + index);
}

onMinigameEnd("stalker-lock", function (result) {
    if (get("stalkerStage") !== "lock-ready") return;
    if (result !== "solved") {
        say("Замок ждёт новой попытки. Компоненты уже установлены.");
        return;
    }
    set("stalkerStage", "safe");
    setZoneState(get("stalkerLab"), "done");
    message("stalker-open", "Дверь открыта", "Замок разблокирован. Можно открыть сейф в карточке лаборатории.");
});

onClose("stalker-safe", function () { tabHint("map"); });

for (var cache = 9; cache <= 67; cache++) {
    (function (zone) {
        onEnter(zone, function () { offerCache(zone); });
        onAnswer("search-" + zone, function (answer) { searchCache(zone, answer); });
    })("zone" + cache);
}

onCommand("broken-probe", "repair", function () {
    var lab = get("stalkerLab");
    var stage = get("stalkerStage");
    if (!has("broken-probe") || !inZone(lab) || minigameOpen()) return;
    if (stage === "parts" && collected(repairParts) === repairParts.length) {
        consume(repairParts);
        closeCaches("repairCache");
        set("stalkerStage", "calibrate");
    } else if (stage !== "calibrate") {
        return;
    }
    minigame("stalker-calibration", "probe-net", "", {
        leave: "warn", text: "Вернись в лабораторию!", seconds: 30, zone: lab
    });
});

onMinigameEnd("stalker-calibration", function (result) {
    if (get("stalkerStage") !== "calibrate") return;
    if (result !== "solved") {
        say("Детали установлены. Калибровку можно повторить в лаборатории.");
        return;
    }
    take("broken-probe");
    give("working-probe");
    set("stalkerStage", "measure");
    var anomaly = get("stalkerAnomaly");
    setZoneState(anomaly, "active");
    reveal(anomaly, "Аномалия A" + (Number(anomaly.slice(4)) - 67));
    message("stalker-calibrated", "Учёный",
        "Детектор готов. Подойди к отмеченной аномалии с открытой игрой, выбери «Измерить» и принеси результаты.");
});

onClose("stalker-calibrated", function () { tabHint("map"); });

for (var anomalyId = 68; anomalyId <= 70; anomalyId++) {
    (function (zone) {
        onCommand(zone, "measure", function () {
            if (zone !== get("stalkerAnomaly") || get("stalkerStage") !== "measure" ||
                !has("working-probe")) return;
            setZoneState(zone, "done");
            set("stalkerStage", "report");
            message("stalker-measured", "Замер записан",
                "Детектор сохранил показания аномалии. Вернись к Учёному.");
        });
    })("zone" + anomalyId);
}
