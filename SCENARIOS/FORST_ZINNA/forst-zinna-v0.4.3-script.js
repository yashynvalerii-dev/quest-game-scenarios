// Конфигурация pools, coords, regions, nicknames и callSigns подставляется сборщиком.
function draw(values) { return values.splice(Math.floor(random() * values.length), 1)[0]; }
function tell(id, title, text, insight) {
    var opts = {title: title, diary: true};
    if (insight) opts.insight = insight;
    popup(id, text, opts);
}
function remind(text) { popup("fz-reminder", text, {title: "Куратор · " + get("mentorName"), seconds: 6, diary: true}); }
function reveal(zone, title) { zoneTitle(zone, title); enableZone(zone); showZone(zone); }
function retire(zone) { hideZone(zone); disableZone(zone); }
function mapHint() { tabHint("map"); }
function hintText() {
    var camp = coords[get("campZone")], region = regions[get("hintZone")];
    var n = (region[0]-camp[0])*111195;
    var e = (region[1]-camp[1])*111195*Math.cos(camp[0]*Math.PI/180);
    var d = Math.sqrt(n*n+e*e), dirs = ["север","северо-восток","восток","юго-восток","юг","юго-запад","запад","северо-запад"];
    if (d <= region[2]) return "Моя стоянка рядом с районом поиска или внутри него.";
    var dir = dirs[(Math.round(Math.atan2(e,n)/(Math.PI/4))+8)%8];
    return "От моей стоянки район поиска — " + dir + ", до его центра примерно " + Math.round(d/100)*100 + " м по прямой.";
}
function receiverHelp() {
    return "Приёмник ищет работающий радиомаяк. Открой «Рюкзак», выбери приёмник и нажми «Взять в руку»: он включится автоматически. На экране появится шкала сигнала, а при открытой игре — звуковые щелчки. Чем выше процент и чаще щелчки, тем ближе маяк. Двигайся только по разрешённым тропам, останавливайся для проверки сигнала. Если сигнал слабеет, выбери другое направление. Если не получается — вернись к куратору за наводкой.";
}
function findBeacon() {
    var z = get("beaconZone");
    if (get("phase") !== "search" || !inHand("fz-receiver") || !inZone(z) || get("beaconFound")) return;
    set("beaconFound", true);
    setZoneState(z, "done");
    reveal(z, get("beaconName"));
    retire(get("hintZone"));
    tell("fz-found", "Маяк обнаружен", "Ты у источника сигнала. Если он у здания, оставайся снаружи, на разрешённой стороне. На вкладке «Сейчас» доступна команда «Забрать маяк».", "Забрать маяк и вернуться к куратору.");
}

onStart(function () {
    var calls = callSigns.slice(), candidates = pools.candidates.slice();
    var camp = draw(candidates), cache = draw(candidates), beacon = draw(candidates);
    set("campZone", camp); set("cacheZone", cache); set("beaconZone", beacon);
    set("hintZone", pools.hints[beacon]); set("mentorName", draw(nicknames.slice()));
    set("cacheName", "Тайник «" + draw(calls) + "»");
    set("beaconName", "Маяк «" + draw(calls) + "»");
    set("phase", "welcome"); set("beaconFound", false); set("hintGiven", false);
    pools.all.forEach(function (z) { retire(z); });
    // Стоянка видима на карте, но её зона отключена: приёмник не должен ловить ложный сигнал.
    // NPC имеет собственную геометрию близости и остаётся доступен.
    moveTo("NPC1", camp);
    tell("fz-welcome", "Эхо периметра: четыре урока",
        "Добро пожаловать! Ты пройдёшь четыре полевых урока: знакомство с куратором, открытие запертого тайника, работа с приёмником и поиск радиомаяка с возвращением за наградой. Все предметы и действия виртуальные. Места меняются при новом прохождении. Открывай игру у отмеченных мест; не входи в закрытые здания и не сходи с разрешённых троп. Если потеряешься, куратор поможет.", "Закрыть приветствие, найти куратора на карте.");
});
onClose("fz-welcome", function () {
    if (get("phase") !== "welcome") return;
    set("phase", "meet");
    zoneTitle(get("campZone"), "Стоянка куратора · " + get("mentorName"));
    showZone(get("campZone")); show("NPC1"); mapHint();
});

onCommand("NPC1", "talk", function () {
    var phase = get("phase");
    if (phase === "meet") {
        ask("fz-offer", "Зови меня " + get("mentorName") + ". Я твой куратор и торговец. Для начала найди мой тайник. Он заперт, но я уверен, что ты справишься. За доставленный маяк получишь 100 баллов. Возьмёшься?", ["Возьмусь", "Позже"], ["accept", "later"], {near: "NPC1"});
    } else if (phase === "cache") {
        remind("Тайник отмечен на карте: " + get("cacheName") + ". Подойди, открой игру и выбери «Взломать замок».");
    } else if (phase === "unlocked") {
        remind("Замок уже открыт. Вернись к тайнику и нажми «Забрать содержимое».");
    } else if (phase === "search") {
        if (get("beaconFound")) { remind("Ты уже обнаружил маяк. Вернись к нему и нажми «Забрать маяк»."); return; }
        if (get("hintGiven")) { remind(hintText() + " Уточнённый район уже отмечен на карте."); return; }
        set("hintGiven", true);
        reveal(get("hintZone"), "Уточнённый район поиска");
        tell("fz-hint", "Куратор · " + get("mentorName"), hintText() + " Я отметил примерный район на карте. Его центр — не точка маяка. Возьми приёмник в руку, иди по разрешённой тропе и ориентируйся на усиление сигнала.", "Проверить район поиска по сигналу.");
    } else if (phase === "return") {
        if (!has("fz-beacon-1")) { remind("Сначала принеси найденный маяк."); return; }
        ask("fz-deliver", "Отлично, маяк у тебя! Передашь его мне за 100 баллов?", ["Передать маяк", "Позже"], ["deliver", "later"], {near: "NPC1"});
    } else if (phase === "free") {
        remind("Все четыре урока пройдены, награду ты уже получил. Можешь свободно осмотреть район.");
    } else { remind("Сначала ознакомься с приветствием."); }
});
onAnswer("fz-offer", function (answer) {
    if (get("phase") !== "meet") return;
    if (answer !== "accept") { if (answer === "later") remind("Хорошо. Когда будешь готов, поговори со мной снова."); return; }
    var z = get("cacheZone"); set("phase", "cache"); setZoneState(z, "new");
    reveal(z, get("cacheName"));
    tell("fz-cache", "Первое поручение", "Я отметил тайник на карте. Подойди к месту по разрешённой тропе и открой игру. Если тайник у здания, входить внутрь не нужно. Тайник заперт: на месте выбери «Взломать замок» и соедини провода в простой головоломке 3×3.", "Найти тайник и открыть замок.");
});

pools.candidates.forEach(function (z) {
    onCommand(z, "unlock", function () {
        if (get("phase") !== "cache" || get("cacheZone") !== z || !inZone(z)) { remind("Подойди к отмеченному тайнику и проверь его состояние."); return; }
        if (minigameOpen()) { remind("Головоломка уже открыта."); return; }
        minigame("fz-lock-board", "fz-lock-net", "3x3", {leave: "warn", seconds: 30, zone: z, text: "Вернись к тайнику!"});
    });
    onCommand(z, "collect", function () {
        if (get("phase") !== "unlocked" || z !== get("cacheZone") || !inZone(z)) { remind("Сначала открой тайник и подойди к нему."); return; }
        give("fz-receiver-1");
        if (!has("fz-receiver-1")) { remind("Не удалось забрать приёмник. Попробуй снова."); return; }
        set("phase", "search"); retire(z);
        enableZone(get("beaconZone"));
        tell("fz-receiver", "Приёмник найден", receiverHelp(), "Взять приёмник в руку и найти маяк по сигналу.");
    });
});
pools.candidates.forEach(function (z) {
    onEnter(z, function () { if (z === get("beaconZone")) findBeacon(); });
    onCommand(z, "pick", function () {
        if (get("phase") !== "search" || z !== get("beaconZone") || !get("beaconFound") || !inZone(z)) { remind("Подойди к найденному маяку."); return; }
        // Таблица состояний блокирует команду без приёмника; проверка защищает от смены руки между отображением и нажатием.
        if (!inHand("fz-receiver")) { remind("Возьми приёмник в руку."); return; }
        give("fz-beacon-1");
        if (!has("fz-beacon-1")) { remind("Не удалось забрать маяк. Попробуй снова."); return; }
        set("phase", "return"); retire(z); retire(get("hintZone"));
        tell("fz-return", "Маяк в рюкзаке", "Ты забрал радиомаяк. Вернись к куратору на его стоянку, поговори и передай находку.", "Отдать маяк куратору и получить награду.");
    });
});
onHand(function () { findBeacon(); });
onMinigameEnd("fz-lock-board", function (result) {
    if (get("phase") !== "cache") return;
    if (result !== "solved") { remind("Замок пока закрыт. Подойди к тайнику и попробуй взлом снова."); return; }
    set("phase", "unlocked"); setZoneState(get("cacheZone"), "active");
    tell("fz-unlocked", "Замок открыт", "Отлично! Теперь на карточке тайника нажми «Забрать содержимое».", "Забрать содержимое тайника.");
});
onAnswer("fz-deliver", function (answer) {
    if (get("phase") !== "return") return;
    if (answer !== "deliver") { if (answer === "later") remind("Хорошо. Маяк останется у тебя до передачи."); return; }
    if (!has("fz-beacon-1")) { remind("Маяка нет в рюкзаке."); return; }
    take("fz-beacon-1");
    if (has("fz-beacon-1")) { remind("Не удалось принять маяк. Попробуй снова."); return; }
    set("phase", "free"); points(100);
    tell("fz-reward", "Обучение пройдено", "Маяк принят. Ты получил 100 баллов и освоил четыре урока. Спасибо за работу! Мир остаётся открытым.", "Все четыре урока выполнены.");
});
["fz-cache", "fz-hint", "fz-return"].forEach(function (id) { onClose(id, mapHint); });
