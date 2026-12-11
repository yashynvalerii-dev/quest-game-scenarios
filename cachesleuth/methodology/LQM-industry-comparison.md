# LQM v1.0 — сопоставление с отраслевыми подходами (11.12.2026)
Исследование CS-023; предложения для LQM 1.1, не утверждённые требования. LQM 1.0 не изменяется. Нет единого обязательного стандарта квест-дизайна.
| Подход | Применимость | Рекомендация |
|---|---|---|
| Bethesda Radiant Story / Quest Aliases | Разделение роли и назначаемой локации | Контракт роли: ID, тип места, условия, ограничения, назначение и сохранение |
| Doran & Parberry Quest Generation (2011) | Структура RPG-квестов | Библиотека атомарных действий, мотивов и составных шаблонов |
| Emily Short Storylets | Событие с условиями и последствиями | Каталог событий: предусловия, содержание, эффекты, однократность |
| MDA (Hunicke et al., 2004) | Mechanics, Dynamics, Aesthetics | Для каждого механизма установить ожидаемое поведение и переживание игрока |
| PCG (Shaker et al., 2016) | Генерация с ограничениями | Seed, валидация полного размещения, отказ при нехватке допустимых мест |
| Heinz & Schlieder (2018) | Пространственно-временные паттерны location-based games | Библиотека GPS-событий: вход, выход, близость, пребывание; отдельно проверять погрешность и доступ |
| CD Projekt RED, Paweł Sasko, GDC | Нарратив, выбор, последствия, темп | Сюжетная мотивация и ценность каждого поручения; отсутствие бессодержательных действий |
| inkle Ink | Прототипирование и условный текст | Повторное использование существующего Ink Quest Game, не замена формата |
| Epic Gameplay Tags | Состояния отдельно от оформления | Стабильные ID и канонические статусы; представление выводится из состояния |
| IGDA / Xbox accessibility | Ясная информация и независимость от цветов | Текст+значок, понятные названия, не только цвет |
## Практический вывод
Наиболее близкое ядро LQM — Radiant Story + Quest Grammar + Storylets + location-based patterns. MDA задаёт критерии игрока, PCG — пространственную генерацию; CDPR — качество сюжета. LQM остаётся интеграционной методикой GPS-квестов, не международным стандартом. Предложение LQM 1.1: формальный паспорт квеста, контракт роли, каталог базовых действий/событий, модель состояния, критерии качества и тестовая матрица. Полевая проверка 1.0 ещё впереди.
## Источники
- https://starfield.creationkit.bethesda.net/Category%3ARadiant_Story
- https://ianparberry.com/research/quests/
- https://emshort.blog/tag/quality-based-narrative/
- https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/
- https://link.springer.com/book/10.1007/978-3-319-42716-4
- https://agile-gi.eu/images/conferences/2018/documents/shortpapers/106%20A%20Pattern-based%20Framework%20for%20Designing%20Location-based%20Games.pdf
- https://gdcvault.com/play/1028897/10-Key-Quest-Design-Lessons
- https://www.inklestudios.com/ink/
- https://dev.epicgames.com/documentation/unreal-engine/using-gameplay-tags-in-unreal-engine
- https://igda-gasig.org/get-involved/sig-initiatives/resources-for-game-developers/sig-guidelines/on-visual-disabilities/
- https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/114
