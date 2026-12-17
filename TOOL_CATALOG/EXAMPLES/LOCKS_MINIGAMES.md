# 🔐 Замки, проверки и мини-игры

[← Образцы](README.md) · [← Главный каталог](../README.md)

**Область:** Код, пароль, составной код, выбор комбинации, Net, оформление, отмена и повтор.

## Готовые импорты

### Пять замков и согласие до ввода

[JSON для импорта](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/ee4629852d960fdfaa93024816dd59481802d4b9/TRAINING/FIVE_LOCKS/IMPORTS/%D0%9F%D1%8F%D1%82%D1%8C%20%D0%B7%D0%B0%D0%BC%D0%BA%D0%BE%D0%B2%20v0.1.1%20-%20ValeriiYashyn2.json) · [Описание и версия](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/FIVE_LOCKS/VERSIONS/v0.1.1/RELEASE.md)

- Файл: Пять замков v0.1.1 - ValeriiYashyn2.json.
- Git blob: `5f95bf6fb3a539b6e36f7c5e09411e96f93469f7`.
- Проверки: Три модельных маршрута; полный повтор на текущем движке не подтверждён.
- Доступ: закрытый репозиторий; требуется вход владельца. Совместимость с v0.99.13 b0176 не считать подтверждённой автоматически.

### Одна Net в трёх оформлениях

[JSON для импорта](https://github.com/yashynvalerii-dev/quest-game-scenarios/blob/8a067296f47e46fbd3065bdabc30656d521ca525/SCENARIOS/TOOL_TESTS/net-look-v0.1.0.json) · [Описание и версия](https://github.com/yashynvalerii-dev/quest-game-scenarios/blob/8a067296f47e46fbd3065bdabc30656d521ca525/SCENARIOS/TOOL_TESTS/README.md)

- Файл: net-look-v0.1.0.json.
- Git blob: `7fa66f2eada115d58e9ab65b75b8085c80eccf13`.
- Проверки: Проверка событиями движка f024d00; актуальная лабораторная приёмка не подтверждена.
- Доступ: публичный пример. Совместимость с v0.99.13 b0176 не считать подтверждённой автоматически.

### Тройной доступ (R-20) — Слесарь

**«Тройной доступ»** — три независимых альтернативы открытия одного игрового замка: 🧩 головоломка, 🔢 PIN-код, 🔑 подходящий электронный ключ/прибор в руке. Игрок выбирает способ в едином контекстном диалоге (R-14), может отказаться и вернуться. Любой успешный способ приводит к одному общему результату, без повторного зачёта/награды; ошибка или отмена не завершает обыск. Не дублировать кнопки во время открытого вопроса. Применять как предпочтительный проверенный образец там, где сюжету нужен выбор способов открытия, а не обязательный набор для каждого замка.

[Импорт и описание CACHE_UX v0.1.5](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/CACHE_UX/VERSIONS/v0.1.5/RELEASE.md) · [Отзыв владельца](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/CACHE_UX/IMPRESSIONS.md) · [Канонический свод](../../SCENARIO_RULES.md).

Владелец 17.12.2026 испытал Слесаря и оценил «отличный вариант»; утвердил имя механики «Тройной доступ». [Стенд CACHE_UX v0.1.5](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/CACHE_UX/VERSIONS/v0.1.5/RELEASE.md), [журнал впечатлений](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/CACHE_UX/IMPRESSIONS.md). Сверка 17.12.2026: актуальные STATE.md, docs/DECISION_LOG.md (D-058, D-062, D-077, D-078, D-089), public/engine/game.js (`ask`, `minigame`, `inHand`, `completeTask`). PIN сейчас штатная проверка `code` в задаче, не будущая отдельная мини-игра кодового замка D-089. В испытанном образце один ключ на все тайники; индивидуальные, групповые, мастер-ключи и перемешивание — отдельные кандидаты, ещё не проверенные владельцем. Ядро не изменять.

## Следующее расширение и проверка

Новые типы мини-игр только после выпуска. Проверять выход из зоны, отмену, неверный ответ, сохранение.

Не создавать новый файл для каждого отдельного инструмента: расширять общий тематический стенд, если это не мешает наглядности и диагностике.
