# 📍 Прибытие, зоны и время

[← Образцы](README.md) · [← Главный каталог](../README.md)

**Область:** GPS, кнопка подтверждения, команда объекта, вопрос при входе и по кнопке, автоматическая отметка, таймеры, независимое завершение.

## Готовые импорты

### Пять способов прибытия по очереди

[JSON для импорта](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/ee4629852d960fdfaa93024816dd59481802d4b9/TRAINING/ARRIVAL_CHECK/IMPORTS/%D0%9A%D0%BE%D0%BD%D1%82%D1%80%D0%BE%D0%BB%D1%8C%20%D0%BF%D1%80%D0%B8%D0%B1%D1%8B%D1%82%D0%B8%D1%8F%20v0.1.0%20-%20ValeriiYashyn2.json) · [Описание и версия](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_CHECK/VERSIONS/v0.1.0/RELEASE.md)

- Файл: Контроль прибытия v0.1.0 - ValeriiYashyn2.json.
- Git blob: `e1baf72f7313fcc26108c331f64ddcf5ac97ec54`.
- Проверки: Исторический стенд; прежний личный тест, полный повтор на текущем движке не подтверждён.
- Доступ: закрытый репозиторий; требуется вход владельца. Совместимость с v0.99.13 b0176 не считать подтверждённой автоматически.

### Пять способов прибытия параллельно

[JSON для импорта](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/ee4629852d960fdfaa93024816dd59481802d4b9/TRAINING/ARRIVAL_CHECK/IMPORTS/%D0%9A%D0%BE%D0%BD%D1%82%D1%80%D0%BE%D0%BB%D1%8C%20%D0%BF%D1%80%D0%B8%D0%B1%D1%8B%D1%82%D0%B8%D1%8F%20v0.2.0%20-%20ValeriiYashyn2.json) · [Описание и версия](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_CHECK/VERSIONS/v0.2.0/RELEASE.md)

- Файл: Контроль прибытия v0.2.0 - ValeriiYashyn2.json.
- Git blob: `3abaea2e142e56e1789b6f4367afcef2b794be05`.
- Проверки: Текущий кандидат; четыре мок-прогона; владелец наблюдал выбор цели и стрелку карты, полный прогон не подтверждён.
- Доступ: закрытый репозиторий; требуется вход владельца. Совместимость с v0.99.13 b0176 не считать подтверждённой автоматически.

### Таймер замера и взаимодействие с зоной

[JSON для импорта](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/ee4629852d960fdfaa93024816dd59481802d4b9/TRAINING/D087/IMPORTS/%D0%A2%D0%B5%D1%81%D1%82%20%D0%B2%D1%82%D0%BE%D1%80%D0%BE%D0%B3%D0%BE%20%D1%8D%D1%82%D0%B0%D0%BF%D0%B0%20-%20D-087%20v0.1.1%20-%20ValeriiYashyn2.json) · [Описание и версия](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/D087/VERSIONS/v0.1.1/RELEASE.md)

- Файл: Тест второго этапа - D-087 v0.1.1 - ValeriiYashyn2.json.
- Git blob: `2438f4f7162559d688be57336e0e3a9c72290336`.
- Проверки: Ручная Лаборатория 7/7 на v0.99.8 b0171, F5 проверен; поле и текущая версия движка требуют проверки.
- Доступ: закрытый репозиторий; требуется вход владельца. Совместимость с v0.99.13 b0176 не считать подтверждённой автоматически.

## 💬 Точка В — автоматический вопрос при входе (предпочтение владельца)

17.12.2026 владелец выбрал этот вариант в «Контроль прибытия · параллельные цели» v0.2.0, движок 0.99.13 b0176. При входе в зону с активным поручением звучит сигнал, есть вибрация и над нижними вкладками появляется синяя интерактивная плашка с вопросом и кнопкой «Ответить»; карту не требуется покидать. По кнопке игрок выбирает «Да, отметиться» или «Нет, позже». При выходе без ответа вопрос закрывается, повторный вход или команда объекта позволяет открыть его снова, пока поручение доступно. В сценариях предпочитать этот способ для осознанного действия или подтверждения прибытия, не заменяя им все остальные реакции без сюжетной причины.

Статус: появление плашки и закрытие вопроса при выходе подтверждены владельцем в Лаборатории; ответ «Да», зачёт и полный цикл в этом отчёте не подтверждены. [Отчёт лаборатории (закрытый)](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_CHECK/REPORTS/lab-q-arrivalcheck02-2026-12-17-12-57.md).

## Следующее расширение и проверка

Проверять границы GPS, отказ и повтор, просрочку, восстановление и отсутствие двойного зачёта.

Не создавать новый файл для каждого отдельного инструмента: расширять общий тематический стенд, если это не мешает наглядности и диагностике.

## 17.12.2026 — ARRIVAL_EVENTS v0.1.0: три объекта, шесть базовых событий прибытия/убытия (onArrive/onLeave, onEnter/onExit, внутренние char-near/char-far). Четыре прямых JS popup, настоящий NPC демонстрирует нативное появление/закрытие карточки и связанного вопроса; onAnswer(left) — косвенная реакция, не char-far. 6/6 ×2 reducer, validate 0, контакт сверён. Все три станции повторяемы; ручной прогон ожидается. [Импорт](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_EVENTS/IMPORTS/arrival-six-v0.1.0.json) · [Релиз/тест](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_EVENTS/VERSIONS/v0.1.0/RELEASE.md) · [Журнал](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_EVENTS/IMPRESSIONS.md). Ядро не изменено; CACHE_GOALS v0.2.0 также ожидает визуальных отзывов.

## 17.12.2026 — ARRIVAL_EVENTS v0.2.0: девять говорящих объектов A1–A3 (точки заданий), B1–B3 (зоны), C1–C3 (настоящие NPC). A1 автоматический зачёт через JS (не штатный автозачёт GPS), A2 ручная GPS-кнопка, A3 сценарный ask/unask; B1 штатная карточка/сигнал, B2 контекстный локальный вопрос, B3 state table; C1 нативное приглашение, C2 Ink, C3 команды и onAnswer(left). 9/9 reducer, validate 0, контакт сверён. Визуальный прогон ожидается. [Импорт](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_EVENTS/IMPORTS/arrival-six-v0.2.0.json) · [Релиз/тест](https://github.com/yashynvalerii-dev/quest-game-scenarios-private/blob/main/TRAINING/ARRIVAL_EVENTS/VERSIONS/v0.2.0/RELEASE.md). Ядро не изменено; предыдущие версии сохранены.
