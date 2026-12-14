// CLS (D-068): авторские связи для будущего API.
// welcome → Торговец (npc1).
// scientist_revealed → вопрос trader_offer → Учёный (npc2).
// scientist_intro: «Из чего сложилось» → реплика Учёного;
// «Что изменилось» → встреча со Специалистом (npc3).
// specialist_intro → выбранный Тайник (cacheZone).
// block_found → выбранная Лаборатория (labZone).
// lab_restored → необязательная встреча с Торговцем (npc1).
// Связи открываются вместе со знанием игрока и ведут к текущей раскладке.

// Укажи реальные ID после создания активности и четырёх шагов.
// Пока goals = null, сценарий работает с сообщениями и обычными метками.
// Пример: { activity: "a1", scientist: "t1", specialist: "t2", cache: "t3", lab: "t4" }
var goals = null;

function completeGoal(step) {
    if (taskOpen(step)) {
        completeTask(step);
    }
}

function pick(list) {
    return list[Math.floor(random() * list.length)];
}

onStart(function () {
    var traderPlaces = ["zone1", "zone4", "zone5", "zone19", "zone20"];
    var buildingZones = [
        "zone1", "zone2", "zone3", "zone4", "zone5", "zone6",
        "zone8", "zone10", "zone11", "zone19", "zone21"
    ];
    var pointZones = [
        "zone7", "zone9", "zone12", "zone13", "zone14", "zone15",
        "zone16", "zone17", "zone18", "zone20", "zone22"
    ];

    var traderPlace = pick(traderPlaces);
    var remainingPlaces = [];
    for (var n = 1; n <= 22; n++) {
        var zoneId = "zone" + n;
        if (zoneId !== traderPlace) {
            remainingPlaces.push(zoneId);
        }
    }

    var scientistIndex = Math.floor(random() * remainingPlaces.length);
    var scientistPlace = remainingPlaces.splice(scientistIndex, 1)[0];
    var specialistPlace = pick(remainingPlaces);

    function isFree(id) {
        return id !== traderPlace && id !== scientistPlace && id !== specialistPlace;
    }

    var labZone = pick(buildingZones.filter(isFree));
    var cacheZone = pick(pointZones.filter(isFree));

    set("labZone", labZone);
    set("cacheZone", cacheZone);
    set("labName", "Лаборатория «" + pick([
        "Фаза-12", "Седьмой контур", "Тихий спектр", "Зеркальный свод"
    ]) + "»");
    set("cacheName", "Тайник «" + pick([
        "Эхо", "Рубеж", "Иней", "Кварц"
    ]) + "»");

    set("traderName", pick(["Жмот", "Счётчик", "Мелочь", "Завсклад", "Пломба"]));
    set("scientistName", pick(["Линза", "Керн", "Пробник", "Спектр", "Ртуть"]));
    set("specialistName", pick(["Калибр", "Допуск", "Трассер", "Репер", "Шкала"]));
    set("storyStage", "trader");

    moveTo("npc1", traderPlace);
    moveTo("npc2", scientistPlace);
    moveTo("npc3", specialistPlace);

    for (var candidate = 1; candidate <= 22; candidate++) {
        var candidateId = "zone" + candidate;
        if (candidateId !== labZone && candidateId !== cacheZone) {
            disableInvite(candidateId);
        }
    }

    show("npc1");
    hide("npc2");
    hide("npc3");

    hideZone(labZone);
    disableZone(labZone);
    hideZone(cacheZone);
    disableZone(cacheZone);

    log("Торговец: " + traderPlace +
        " · Учёный: " + scientistPlace +
        " · Специалист: " + specialistPlace);
    log(get("labName") + ": " + labZone +
        " · " + get("cacheName") + ": " + cacheZone);

    popup(
        "welcome",
        "Лаборатория перестала выходить на связь. Найди Торговца и спроси, что произошло.\n\n💭 Пришла мысль\nОткрою «Карту» и найду Торговца.",
        { title: "Лаборатория: перезапуск", diary: true }
    );
});

onClose("welcome", function () {
    tabHint("map");
});

// Новые места уже показаны к моменту закрытия этих сообщений.
onClose("scientist_revealed", function () {
    tabHint("map");
});

onClose("scientist_intro", function () {
    tabHint("map");
});

onClose("specialist_intro", function () {
    tabHint("map");
});

onClose("block_found", function () {
    tabHint("map");
});

onCommand("npc1", "talk", function () {
    var stage = get("storyStage");
    var name = get("traderName");

    if (stage === "trader") {
        disableCommand("npc1", "talk");
        ask(
            "trader_offer",
            "Зови меня " + name + ". Перед тем как связь пропала, ко мне заходил " +
            "учёный из лаборатории. Искал диски для записи показаний. " +
            "Поговоришь с ним?",
            ["Да сделаю", "В другой раз"],
            ["accept", "later"]
        );
    } else if (stage === "restored") {
        set("storyStage", "rewarded");
        points(100);
        popup(
            "trader_reward",
            "Учёный уже вышел на связь. Показания снова идут. Спасибо за помощь!\n\n" +
            "Награда: 100 баллов.",
            { title: name, diary: true }
        );
    } else if (stage === "rewarded") {
        popup("trader_greeting", "Рад снова тебя видеть.", { title: name });
    } else {
        popup(
            "trader_reminder",
            "Если потеряешь зацепку, загляни в дневник.",
            { title: name }
        );
    }
});

onAnswer("trader_offer", function (answer) {
    enableCommand("npc1", "talk");

    if (answer === "accept" && get("storyStage") === "trader") {
        set("storyStage", "scientist");
        show("npc2");
        if (goals) {
            startActivity(goals.activity);
        }
        popup(
            "scientist_revealed",
            "Я отметил на карте место встречи с Учёным.\n\n💭 Пришла мысль\nНайду Учёного по метке на карте и расспрошу его.",
            { title: get("traderName"), diary: true }
        );
    }
});

onCommand("npc2", "talk", function () {
    if (get("storyStage") === "scientist") {
        set("storyStage", "specialist");
        show("npc3");
        if (goals) {
            completeGoal(goals.scientist);
        }
        popup(
            "scientist_intro",
            "Зови меня " + get("scientistName") + ". Установка продолжала работать, " +
            "но блок связи отказал. Поговори со Специалистом. " +
            "Он обслуживал установку и знает, где взять запасной блок.\n\n💡 Озарение\nУстановка всё ещё работает, отказал только блок связи. Начну с него — поищу Специалиста.",
            { title: "Учёный — " + get("scientistName"), diary: true }
        );
    } else {
        popup(
            "scientist_reminder",
            "Проверяю последние записи. Всё, что мне удалось выяснить, уже в твоём дневнике.",
            { title: "Учёный — " + get("scientistName") }
        );
    }
});

onCommand("npc3", "talk", function () {
    if (get("storyStage") === "specialist") {
        set("storyStage", "cache");
        var cacheZone = get("cacheZone");
        zoneTitle(cacheZone, get("cacheName"));
        enableZone(cacheZone);
        showZone(cacheZone);
        if (goals) {
            completeGoal(goals.specialist);
        }

        popup(
            "specialist_intro",
            "Зови меня " + get("specialistName") + ". Я оставил запасной блок связи. " +
            get("cacheName") + " отмечен на карте. Найди его, а потом отнеси блок в лабораторию.\n\n💭 Пришла мысль\nПроверю тайник Специалиста, там должен быть запасной блок.",
            { title: "Специалист — " + get("specialistName"), diary: true }
        );
    } else {
        popup(
            "specialist_reminder",
            "Подсказку про запасной блок я уже передал. Сверься с дневником.",
            { title: "Специалист — " + get("specialistName") }
        );
    }
});

function offerZoneAction(zoneId) {
    if (get("storyStage") === "cache" && zoneId === get("cacheZone")) {
        ask(
            "search_cache",
            "Ты у тайника Специалиста. Обыскать его?",
            ["Обыскать", "Позже"],
            ["search", "later"]
        );
    } else if (get("storyStage") === "lab" &&
               zoneId === get("labZone") &&
               !minigameOpen()) {
        ask(
            "repair_lab",
            "Ты у терминала. Установить запасной блок и настроить соединение?",
            ["Начать ремонт", "Позже"],
            ["repair", "later"],
            { near: zoneId }
        );
    }
}

for (var index = 1; index <= 22; index++) {
    onEnter("zone" + index, (function (zoneId) {
        return function () {
            offerZoneAction(zoneId);
        };
    })("zone" + index));
}

onAnswer("search_cache", function (answer) {
    if (answer === "search" &&
        get("storyStage") === "cache" &&
        inZone(get("cacheZone"))) {
        set("storyStage", "lab");
        hideZone(get("cacheZone"));
        disableZone(get("cacheZone"));
        zoneTitle(get("labZone"), get("labName"));
        enableZone(get("labZone"));
        showZone(get("labZone"));
        if (goals) {
            completeGoal(goals.cache);
        }

        popup(
            "block_found",
            "Ты нашёл запасной блок связи. Следующая точка — " + get("labName") + ".\n\n📝 Вывод\nЗапасной блок у меня. Пора к терминалу.",
            { title: "Тайник обыскан", diary: true }
        );
    }
});

// Если редактор назначил другие ID двум копиям Net, обнови их здесь.
var repairPalettes = {
    terminal: "mini1",
    seal: "mini2",
    emergency: "mini3"
};

onAnswer("repair_lab", function (answer) {
    var labZone = get("labZone");
    if (answer !== "repair" || get("storyStage") !== "lab" ||
        !inZone(labZone) || minigameOpen()) {
        return;
    }

    ask(
        "repair_palette",
        "Терминал готов. Как отобразить схему соединения?",
        ["Терминал лаборатории", "Магическая печать", "Аварийный щиток", "Позже"],
        ["terminal", "seal", "emergency", "later"],
        { near: labZone }
    );
});

onAnswer("repair_palette", function (answer) {
    var labZone = get("labZone");
    if (!Object.prototype.hasOwnProperty.call(repairPalettes, answer) ||
        get("storyStage") !== "lab" || !inZone(labZone) || minigameOpen()) {
        return;
    }

    minigame("restore_link", repairPalettes[answer], "", {
        leave: "warn",
        text: "Вернись к терминалу!",
        seconds: 30,
        zone: labZone
    });
});

onMinigameEnd("restore_link", function (result) {
    if (get("storyStage") !== "lab") {
        return;
    }

    if (result === "solved") {
        set("storyStage", "restored");
        if (goals) {
            completeGoal(goals.lab);
            finishActivity(goals.activity);
        }
        popup(
            "lab_restored",
            "Связь восстановлена. Лаборатория снова передаёт показания.\n\n" +
            "Можешь продолжить свободную игру. Если захочешь забрать награду, " +
            "загляни к Торговцу.\n\n🧠 Осознание\nУстановка всё это время работала, а замена блока вернула связь. Дело сделано. Если захочу, зайду к Торговцу за наградой.",
            { title: "Лаборатория восстановлена", diary: true }
        );
    } else if (result === "left") {
        log("Ремонт прерван выходом из зоны. При возвращении можно начать снова.");
    } else if ((result === "gaveup" || result === "stopped") &&
               inZone(get("labZone"))) {
        offerZoneAction(get("labZone"));
    }
});
