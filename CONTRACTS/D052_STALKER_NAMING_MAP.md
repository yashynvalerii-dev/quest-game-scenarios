# D-052 — Соответствие коллекций классам STALKER GPS

Рабочая таблица сценарного отдела. Ключи ниже сверены с веткой `claude/dev`. Предложенные соответствия условны и применяются только при подтверждённом назначении объекта.

- [brokerPlaces.js](https://github.com/yashynvalerii-dev/stalker-gps-game/blob/claude/dev/src/services/brokerPlaces.js) определяет фактическое назначение по тегам, жильцу, территории и размеру.
- [landmarks.js](https://github.com/yashynvalerii-dev/stalker-gps-game/blob/claude/dev/src/services/landmarks.js) определяет значимость.
- [toponymy.js](https://github.com/yashynvalerii-dev/stalker-gps-game/blob/claude/dev/src/world/toponymy.js) задаёт словарь типов и правила отображения.

## Здания

| Типы нашего каталога | Класс brokerPlaces | Ключ TYPES при подтверждении |
|---|---|---|
| institute | school при наличии учебного назначения | university при соответствующем теге |
| laboratory, researchCenter, designBureau, observatory, archive, testFacility | По фактическим тегам. Специального класса нет | building, либо factory для подтверждённого производственного объекта |
| clinic | medical | clinic или hospital по тегам |
| administration | office | public для общественного корпуса, иначе building |
| workshop | garage для авторемонта, industrial для производства | factory для производственного цеха, иначе building |
| factory | industrial | factory |
| depot, warehouse, storageFacility, materialBase, distributionCenter, cargoTerminal, refrigeratedWarehouse, sparePartsWarehouse | warehouse при наличии складского назначения | warehouse или hangar по тегам |
| grainElevator | warehouse или farm по фактическим признакам | silo при подтверждении |
| bulkStorage | warehouse при подтверждении | hangar при подтверждении, иначе warehouse только для склада |
| tankFarm | warehouse при складских тегах, включая building=storage_tank | Специального ключа нет |
| documentRepository, materialRepository | По фактическим тегам. Специального класса нет | building |
| powerSubstation, waterTreatment, communications | По фактическим тегам. Специального класса нет | building. mast только для подтверждённой мачты |

## Комплексы

Комплекс — свойство геометрии или группировки. Класс назначения определяется отдельно. Эти соответствия применимы при наличии данных о назначении всего комплекса.

| Типы нашего каталога | Класс brokerPlaces | Ключ TYPES |
|---|---|---|
| researchComplex, laboratoryComplex, archiveComplex | Специального класса нет | Специального ключа комплекса нет |
| industrialComplex, manufacturingComplex | industrial | industrial для территории с landuse=industrial |
| warehouseComplex, logisticsPark | warehouse при складском назначении | warehouse для подтверждённого складского объекта |
| serviceComplex | garage для авторемонта, industrial для производства | По типу объекта, отдельного ключа нет |
| medicalCampus | medical | clinic или hospital по тегам |
| technicalCampus | school при учебном назначении | university или college по тегам |
| utilitiesComplex, energyComplex | По фактическим тегам. Специального класса нет | Специального ключа комплекса нет |
| residentialComplex | residential | building для здания |
| marketComplex | shop | market или mall по тегам |

Если у значимого комплекса нет точного ключа, для отображения общего контура потребуется согласовать добавление подходящего существительного в TYPES с родом и переводом. Не присваивать вымышленное назначение географической классификации.

## Точки, NPC и формулы

- `cache`, `stash`, `deadDrop`, `emergencySupply`, `rendezvous`, `observation`, `radio`, `find`, `measurement`, `incidentTrace` — сюжетные роли точек. Координаты кандидатов даёт Radar Fox. Слова вроде «схрон» и «точка связи» могут пополнить TYPES для именуемых значимых точек. Например, «Точка связи у холма» использует существительный тип и подтверждённый ключ NEAR.
- `trader`, `guide`, `mechanic`, `radioOperator`, `scout`, `researcher` — роли NPC. Прозвища выбираются из отдельного словаря персонажей.
- **ADJ** содержит согласуемые признаки. «Дальний резерв» и «Сектор Г-4» — готовые вымышленные названия, у них нет прямого соответствия ADJ.
- **NEAR** содержит подтверждённые ориентиры. Наши лавка, развилка, насыпь, мостик, поворот и просека отсутствуют в исходном NEAR. Добавление требует подтверждённого признака места и перевода.
- **SIDE** содержит стороны N/S/E/W и использует фактическое положение относительно выбранного центра. Вымышленное имя «Северный каскад» не задаёт направление.
- Вымышленные фирмы, учёные и кодовые названия сохраняются как сценарные словари. Для шаблонов «компании …», «имени …» и «тип + кодовое название» нужно отдельно согласовать способ подключения. В текущих трёх формулах STALKER таких шаблонов нет.

Правила D-052 действуют при показе: природные названия сохраняются, исторические сохраняются почти как есть, реальные гражданские названия не показываются. Значимые объекты получают игровые имена, мелким достаточно описания. Режим D-053 задаёт раскладку на прохождение. Для формул сохраняется выбранный тип и параметры формулы, чтобы собрать имя на языке игрока при показе.
