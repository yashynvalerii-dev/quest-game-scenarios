# Учебный торговец — актуальная версия 09.12.2026
Источник: отчёт редактора 14:26 UTC, сборка 14:27:49 UTC, v0.71.0 b0097. Сокращены исключительно комментарии и пустые строки; не импортируемый JSON. Координаты и контакты исключены. Статическая проверка 0 ошибок; робот 601 состояние, 7 предупреждений, 0/2 финалов. Ручная приёмка a2 ещё не выполнена.
## Карта
zone1 Свалка, zone2 Мастерская, скрыты. npc1 Торговец reputation=0. coins=100, ind1 Деньги. class1 Металлолом скрыт weight100 condition100; class2 Шестерёнка скрыта weight200 condition100; class3 Аптечка видима weight150 condition100; class4 Артефакт скрыт weight50 condition100. Статических экземпляров нет. onStart создаёт по пять class1/zone1 и class2/zone2.
a1 Сбор металлолома, a2 Поиск шестерёнок: запуск кубиком, без баллов, срока и повторов, заказчик npc1, отказ из карточки разрешён, штраф reputation -5. Награда 30/90 монет. t1/t2 без места, только проверка по сценарию. t1 «Собери три единицы металлолома и принеси их торговцу. Начать поиск можно на свалке.» t2 «Принеси торговцу три шестерёнки. Начать поиск можно в мастерской.» end1/end2 успех, не завершают игру. Текст end2 предложен «Три шестерёнки доставлены торговцу. Поручение выполнено.»; фактическое изменение текста после скриншота «Готово!» не подтверждено.
## JS
```js
var item, buyPrices, sellPrices;
// Сдача первого поручения: проверка, зачёт, атомарное изъятие.
function deliverScrap() {
  if (!taskOpen("t1")) return false;
  if (countOf("class1") < 3) return false;
  completeTask("t1");
  if (!takeOf("class1",3)) error("Не удалось забрать металлолом");
  return true;
}
function acceptScrap() { startActivity("a1"); }
// Pure: цена покупки, цена продажи.
function price(item) {
  if (!Object.prototype.hasOwnProperty.call(buyPrices || {}, String(item))) error("нет цены");
  return __qgGet(buyPrices,item);
}
function sellPrice(item) {
  if (!Object.prototype.hasOwnProperty.call(sellPrices || {}, String(item))) error("нет цены");
  return __qgGet(sellPrices,item);
}
// Action: торговля одним экземпляром.
function sell(item) {
  if (countOf(item)<=0) return false;
  if (!takeOf(item,1)) return false;
  add("coins",sellPrice(item)); return true;
}
function buy(item) {
  if (get("coins")<price(item)) return false;
  spawn(item,"player"); add("coins",0-price(item)); return true;
}
// Прогресс обратимый, не зачёт.
function checkScrap() { setProgress("t1","Собрано металлолома",countOf("class1"),3); }
onGet("class1",function(step){checkScrap();});
onOpen("t1",function(step){checkScrap();});
onLose("class1",function(step){checkScrap();});
// Начальная инициализация цен и независимого мира.
onStart(function(step){
  buyPrices={}; __qgSet(buyPrices,"class1",10); __qgSet(buyPrices,"class2",30); __qgSet(buyPrices,"class3",50); __qgSet(buyPrices,"class4",200);
  sellPrices={}; __qgSet(sellPrices,"class1",5); __qgSet(sellPrices,"class2",15); __qgSet(sellPrices,"class3",25); __qgSet(sellPrices,"class4",100);
  log(buyPrices); log(sellPrices);
  for(var count=0;count<5;count++) spawn("class1","zone1");
  for(var count=0;count<5;count++) spawn("class2","zone2");
});
pure("price"); pure("sellPrice");
// Единственный обработчик награды/штрафа для каждой активности.
onActivityEnd("a1",function(step){
  if(step==="done") add("coins",30);
  if(step==="failed") setProp("npc1","reputation",prop("npc1","reputation")-5);
});
function scrapState(){return activityState("a1");}
pure("scrapState");
function refuseScrap(){
  if(activityState("a1")!=="running") return false;
  failActivity("a1"); return true;
}
function scrapProgress(){return Math.min(countOf("class1"),3);}
pure("scrapProgress");
// Второе поручение: штатные состояния, без дополнительных переменных.
function gearState(){return activityState("a2");}
pure("gearState");
function gearAvailable(){return activityState("a1")==="done" && activityState("a2")==="idle";}
pure("gearAvailable");
function acceptGear(){
  if(!gearAvailable()) return false;
  startActivity("a2"); return true;
}
function checkGear(){setProgress("t2","Собрано шестерёнок",countOf("class2"),3);}
function gearProgress(){return Math.min(countOf("class2"),3);}
pure("gearProgress");
onGet("class2",function(step){checkGear();});
onLose("class2",function(step){checkGear();});
onOpen("t2",function(step){checkGear();});
function deliverGear(){
  if(!taskOpen("t2")) return false;
  if(countOf("class2")<3) return false;
  completeTask("t2");
  if(!takeOf("class2",3)) error("Не удалось забрать шестерёнки");
  return true;
}
function refuseGear(){
  if(activityState("a2")!=="running") return false;
  failActivity("a2"); return true;
}
onActivityEnd("a2",function(step){
  if(step==="done") add("coins",90);
  if(step==="failed") setProp("npc1","reputation",prop("npc1","reputation")-5);
});
```
## Ink (полный)
```ink
-> greeting
=== greeting ===
{Привет, {playerName()}! Я местный торговец. Покупаю и продаю разные вещи, а иногда могу предложить работу.|Привет, {playerName()}! Вернулся?|Ну привет, {playerName()}!}
-> menu
=== menu ===
+ [Купить]
    -> shop
+ [Продать]
    -> sellshop
+ [Есть работа?]
    -> jobs
+ [Уйти]
    Удачи, путешественник!
    -> END
=== jobs ===
{
- scrapState() == "idle":
    У меня есть для тебя работа.
- gearAvailable():
    Отлично справился с прошлой работой. Есть ещё одно поручение.
- scrapState() == "running":
    Ты ещё не закончил моё поручение.
- gearState() == "running":
    Как продвигаются поиски шестерёнок?
- else:
    Пока новой работы нет.
}
+ {scrapState() == "idle"} [Сбор металлолома — 30 монет]
    -> scrapOffer
+ {scrapState() == "running"} [Сбор металлолома ({scrapProgress()}/3)]
    -> scrapActive
+ {gearAvailable()} [Поиск шестерёнок — 90 монет]
    -> gearOffer
+ {gearState() == "running"} [Поиск шестерёнок ({gearProgress()}/3)]
    -> gearActive
+ [Назад]
    -> menu
=== scrapOffer ===
Мне нужны три единицы металлолома.
Награда: 30 монет.
Штраф за отказ после принятия: репутация -5.
Ограничения по времени нет.
+ [Принять поручение]
    ~ acceptScrap()
    Начни поиски на свалке. Когда соберёшь три единицы металлолома, возвращайся ко мне.
    -> menu
+ [Пока не готов]
    -> jobs
=== scrapActive ===
~ temp delivered = false
Мне нужны три единицы металлолома.
У тебя сейчас {countOf("class1")} шт.
+ {countOf("class1") >= 3} [Сдать металлолом]
    ~ delivered = deliverScrap()
    {delivered:
        Отлично! Вот твои 30 монет.
    - else:
        Не удалось принять металлолом.
    }
    -> jobs
+ [Отказаться от поручения]
    -> scrapRefuse
+ [Продолжить выполнение]
    -> menu
=== scrapRefuse ===
~ temp refused = false
Ты уверен, что хочешь отказаться?
Твоя репутация у меня снизится на 5 единиц.
+ [Да, отказаться]
    ~ refused = refuseScrap()
    {refused:
        Жаль. Я рассчитывал на тебя.
    - else:
        Поручение уже не выполняется.
    }
    -> jobs
+ [Нет, продолжить]
    -> scrapActive
=== gearOffer ===
~ temp accepted = false
Мне нужны три шестерёнки.
Награда: 90 монет.
Штраф за отказ после принятия: репутация -5.
Ограничения по времени нет.
+ [Принять поручение]
    ~ accepted = acceptGear()
    {accepted:
        Начни поиски в мастерской. Когда соберёшь три шестерёнки, возвращайся ко мне.
    - else:
        Это поручение сейчас недоступно.
    }
    -> menu
+ [Пока не готов]
    -> jobs
=== gearActive ===
~ temp delivered = false
Мне нужны три шестерёнки.
У тебя сейчас {countOf("class2")} шт.
+ {countOf("class2") >= 3} [Сдать шестерёнки]
    ~ delivered = deliverGear()
    {delivered:
        Отлично! Вот твои 90 монет.
    - else:
        Не удалось принять шестерёнки.
    }
    -> jobs
+ [Отказаться от поручения]
    -> gearRefuse
+ [Продолжить выполнение]
    -> menu
=== gearRefuse ===
~ temp refused = false
Ты уверен, что хочешь отказаться?
Твоя репутация у меня снизится на 5 единиц.
+ [Да, отказаться]
    ~ refused = refuseGear()
    {refused:
        Жаль. Я рассчитывал на тебя.
    - else:
        Поручение уже не выполняется.
    }
    -> jobs
+ [Нет, продолжить]
    -> gearActive
=== shop ===
~ temp ok = false
У тебя {get("coins")} монет.
Выбирай товар.
+ [🔩 Металлолом — {price("class1")} монет]
    ~ ok = buy("class1")
    {ok: Вот твой металлолом.|Не хватает денег.}
    -> shop
+ [⚙️ Шестерёнка — {price("class2")} монет]
    ~ ok = buy("class2")
    {ok: Вот твоя шестерёнка.|Не хватает денег.}
    -> shop
+ [💊 Аптечка — {price("class3")} монет]
    ~ ok = buy("class3")
    {ok: Вот твоя аптечка.|Не хватает денег.}
    -> shop
+ [💎 Артефакт — {price("class4")} монет]
    ~ ok = buy("class4")
    {ok: Вот твой артефакт.|Не хватает денег.}
    -> shop
+ [Назад]
    -> menu
=== sellshop ===
~ temp sold = false
У тебя {get("coins")} монет.
Что хочешь продать?
+ {countOf("class1") > 0} [🔩 Металлолом ({countOf("class1")} шт.) — {sellPrice("class1")} монет]
    ~ sold = sell("class1")
    {sold: Забираю металлолом. Вот твои деньги.|Не удалось продать предмет.}
    -> sellshop
+ {countOf("class2") > 0} [⚙️ Шестерёнка ({countOf("class2")} шт.) — {sellPrice("class2")} монет]
    ~ sold = sell("class2")
    {sold: Забираю шестерёнки. Вот твои деньги.|Не удалось продать предмет.}
    -> sellshop
+ {countOf("class3") > 0} [💊 Аптечка ({countOf("class3")} шт.) — {sellPrice("class3")} монет]
    ~ sold = sell("class3")
    {sold: Забираю аптечку. Вот твои деньги.|Не удалось продать предмет.}
    -> sellshop
+ {countOf("class4") > 0} [💎 Артефакт ({countOf("class4")} шт.) — {sellPrice("class4")} монет]
    ~ sold = sell("class4")
    {sold: Забираю артефакт. Вот твои деньги.|Не удалось продать предмет.}
    -> sellshop
+ [Назад]
    -> menu
```
Примечание: это восстановленный эквивалент по отчёту, а не побайтовая резервная копия. В реплике продажи шестерёнки в редакторе единственное число «Забираю шестерёнку». Не вставлять заново без необходимости. Старые комментарии onGet/onOpen в живом JS неверно говорят об автоматическом зачёте; фактически только setProgress. При следующем плановом редактировании исправить комментарии. Не рефакторить до завершения теста; перед третьим поручением оценить штатную параметризацию без обхода анализатора.
