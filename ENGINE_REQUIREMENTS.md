# Quest Game — реестр технических вопросов сценарного отдела

Область: Blockly, игровой API, валидатор и лаборатория Quest Game; исторические вопросы Node-RED сохраняются. Этот реестр **не является ТЗ разработчика** и не изменяет движок. Техническая реализация принадлежит главному разработчику; владелец утверждает изменения поведения игры.

## Правила
- Единая точка входа для технических вопросов; к каждому пункту — статус, проверка, ссылка на первичный артефакт, версия/коммит при подтверждении.
- Статусы: наблюдение → воспроизведение → вопрос разработчику → согласовано → реализовано → проверено. Сценарный тест не равен верификации кода движка.
- Перед созданием нового требования проверять текущий формат квеста, документацию палитры и лаборатории главного разработчика. Не дублировать существующий механизм.
- Детали скрытых сюжетов остаются в приватном репозитории, публично фиксируются только обезличенные технические проблемы.
- Корпоративная почта dev-hub — для согласований, критических проблем и итогов, а не для каждого промежуточного обсуждения.

## QER-001 — Два варианта qg-choice с общим узлом назначения
**Статус:** подозрение, минимальное воспроизведение ожидает лабораторной проверки.

**Наблюдение:** в прежнем сценарии «Электричество в убежище» конвертер/валидатор лаборатории сообщил «У выбора должно быть хотя бы два варианта», хотя конфигурация Node-RED содержала два правила выбора и два выхода к одному следующему заданию. Причина не установлена. Диагностические JSON сами по себе не показывают итоговую нормализованную структуру вариантов.

**Контрольный тест:** на вкладке 08 Quest Game Logic Test начать с принятого квеста «Риск или победа» с одной задачей и финишем, затем добавить qg-choice с двумя выходами к разным финишам, и только после успешной проверки соединить оба выхода с одним финишем. После каждого шага Deploy, экспорт, импорт, лабораторный прогон, точный текст ошибок.

**Ожидается:** два независимых варианта сохраняются и отображаются даже при одинаковой целевой вершине; каждому варианту можно назначить отдельное действие.

**Основание:** отчет пользователя о лаборатории 2026-11-26 и диагностические файлы `quest-game-scenarios-private/DIAGNOSTICS/node-red-full.json`, `node-red-latest.json` (снимки могут обновляться). Регрессионный тест не завершен. Не менять контракт без проверки и решения главного разработчика.

## QER-002 — Пользовательские подписи вариантов выбора
**Статус:** наблюдение; причина не установлена.

**Наблюдение:** Node-RED qg-choice имел подписи правил «вариант 1» и «вариант 2», но экран лаборатории показал кнопки `f1` и `f2` — ID целевых финалов. В лаборатории обе ветви отдельно завершались (победа/проигрыш).

**Ожидается:** уточнить у главного разработчика контракт представления подписей выбора; при предусмотренных пользовательских подписях они должны доходить до игрового интерфейса. Не называть это доказанным дефектом, пока не установлен фактический контракт.

## QER-003 — Минимальный валидный квест и обязательная задача
**Статус:** проверено в лаборатории 2026-11-26.

**Факт:** `qg-quest → qg-finish` — импорт с одной ошибкой «Добавьте хотя бы одно задание». После добавления `qg-task` получено «Квест проходим, финал достижим» (1 задание, 2 шага, 1 переход). Это фактическое правило проверенной версии, а не запрос на изменение.

**Примечание:** использованная задача сохранила GPS-проверку и координаты из редактора; её прохождение было вручную проверено в виртуальной лаборатории, не на физическом GPS.

## Текущая граница
Тест с разными финалами подтверждён скриншотами пользователя: стартовое задание, выбор, два разных финала. Флаг `money`/счётчик 100 в конфигурации `qg-quest` присутствовал, но реальное списание 100 ещё не проверялось. Значение «Баллы: 0» не эквивалентно значению счётчика `money`.

Следующий шаг: проверить оба выхода `qg-choice` на **один** `qg-finish` и сохранить результат, прежде чем добавлять действие изменения `money`.

## Контрольная точка 02.12.2026
QER-001–003 относятся к историческому Node-RED. QER-002: разработчик сообщил исправление подписей в v0.12.1, палитра 0.4.13 (STATE.md); повторная независимая проверка не зафиксирована. QER-001 остаётся открытым историческим вопросом; не утверждать исправление. QER-003 — факт старой версии, не универсальное правило всех версий.

## QER-004 — Сообщение игроку: say и экран «Сейчас»
**Статус:** наблюдение QA и анализ исходников предыдущим сценаристом; вопрос разработчику, не утверждённое требование.
**Факт:** тест «Продавец» v0.29.0: после «Продать» реплика в дневнике, не на экране «Сейчас». По письму, game.js пишет diary; screen.js не отображает say на Сейчас. Развёрнутый код отдельно не сверялся. Задержка не устраняет отсутствие механизма отображения.
**Предложение:** универсальные режимы дневник, экран на N секунд, экран до OK; настройки записи, очередь и взаимодействие с ask. Архитектуру определяет разработчик.
**Приёмка:** соответствующая реплика каждой ветки, устойчивость к перерисовкам, таймер/OK, повторный диалог, совместимость say(text), настройка дневника, восстановление и автономность.
**Источник:** https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261202-0940-quest-game-scenarios-to-quest-game-say-display.md. Заголовок исправлен коммитом 027ffb2 по поручению владельца; доставку проверить. Ответ и реализация не подтверждены.

## QER-005 — Динамические экземпляры предметов
Статус: ограничение по статическому анализу, вопрос разработчику. give/take перемещают заранее объявленный ID, не создают/уничтожают экземпляр. Предложены шаблон и экземпляры с независимыми свойствами; архитектура не утверждена. https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261202-1005-quest-game-scenarios-to-quest-game-item-instances.md

## QER-006 — Глубокие схемы Blockly не сохраняются
Статус: воспроизведено на двух сценариях. При вложении itemTitle(i) в список Продавца либо if health<=0 в обработчик Аномалии запись отклоняется: invalid-argument / Property script contains an invalid nested entity. Отсоединение восстанавливает сохранение. Гипотеза: превышение 20 уровней вложенности Firestore, реконструкция подтверждает риск, фактический отклонённый payload не измерен. Предложена сериализация на границе облачного хранения, решение разработчика. Приоритет высокий. Протокол TESTS/QA_BLOCKLY_2026-12-02.md, регрессия TESTS/REGRESSION_QER-006.md. Письма https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261202-1124-quest-game-scenarios-to-quest-game-blockly-storage-depth.md и https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261202-1418-quest-game-scenarios-to-quest-game-blockly-depth-second-repro.md

## QER-007 — Внешняя граница GPS независимой зоны в лаборатории
Статус: наблюдение и подтверждение исходниками lab.js:344–353. В редакторе две границы, в лаборатории только основной радиус. Предложено отображать эффективную геометрию, круг и контур. Отдельно согласовать видимость запаса в телефоне игрока.

## QER-008 — Локализация журнала зон и таймеров
Статус: воспроизведено. lab.note.zone-in, lab.note.zone-out, lab.note.timer выводятся вместо текста. Предложены переводы с именем/ID.

## QER-009 — Робот и периодический таймер
Статус: наблюдение, требует анализа. 124 состояния, 1/1 финалов, два пути с 30 ожиданиями отмечены как застревание. Ручной выход отменяет таймер. Различать исчерпание лимита и доказанный тупик, не скрывать реальные ошибки.

## QER-010 — Диагностическая панель виртуального игрока
Статус: предложение, не утверждённое требование. Показывать vars, таймеры, зоны выбранного игрока. report.js уже включает vars. Не относится к игровому интерфейсу.
QER-007–010: https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261202-1350-quest-game-scenarios-to-quest-game-anomaly-qa.md . Исправления и ответ пока не проверены.


## Сверка 08.12.2026 — актуальнее прежних статусов

- QER-004: универсальные popup с таймером/OK и записью в дневник документированы в BLOCKS.md; исходная ручная регрессия say/Now отдельно не завершена.
- QER-005: динамические классы/экземпляры v0.47+, spawn/takeOf подтверждены торговлей и засевом, см. новый QA.
- QER-006: исправление v0.29.1 b0036 PR #39 (упаковка Blockly в JSON) сообщено разработчиком; формальные R-01/R-02 не повторены.
- QER-007: разработчик сообщил контуры GPS и исправление v0.44.4 b0056 PR #59; отдельная ручная регрессия не завершена.
- QER-008: добавить к прежнему вопросу новые нелокализованные ключи lab.note.item-zone-in/out, воспроизведено в v0.70.0. Следующее письмо по поручению владельца, не отправлять отдельно сейчас.
- QER-009: отдельная регрессия повторяемого таймера не завершена; v0.66 Worker и лимит не означают исправление именно этого дефекта.
- QER-010: актуальный отчёт лаборатории показывает vars, рюкзак, зоны, таймеры; отдельную интерактивную панель не считать принятой.

## QER-011 — Транзакции, Pure и робот
Реализация v0.64–0.66.1, ручная торговля, восстановление после F5, кнопка после остановки робота, устранение ложного предупреждения Pure подтверждены с оговорками в [QA](TESTS/QA_BLOCKLY_2026-12-07_08.md). Принудительный rollback вручную не проверен. [Итоговое письмо](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261208-0010-quest-game-scenarios-to-quest-game-trade-qa-final.md).

## QER-012 — Программный зачёт и сбор
v0.67 completeTask, v0.68 taskOpen/onGet класса и анализатор защитного условия. Ответы dev-hub 20261208-0844 и 1007. В редакторе checkScrap с двумя обработчиками без замечаний; ручной зачёт ожидается. Не считать QA закрытым.

## QER-013 — Предметы и воздействие зон
[v0.69 — письмо](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261208-1043-quest-game-to-quest-game-scenarios-item-zone-events.md): place с выбором зоны/шага, события входа/выхода, предмет события, рецепт времени. Засев и порядок выхода/получения подтверждены в журнале; преобразование и F5 при воздействии не испытаны. Встроенное «Оставить» отложено до гнёзд.

## QER-014 — Географическая привязка задания
[Запрос](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261208-1110-quest-game-scenarios-to-quest-game-task-place.md), [ответ v0.70](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261208-1126-quest-game-to-quest-game-scenarios-task-place.md). Нет/своё место/ссылка на зону. Привязка t1 к zone1 и отсутствие ошибки редактора подтверждены; прочие режимы требуют теста. Надпись «точка не задана» у связанного задания на скриншоте — возможный дефект интерфейса, перепроверить.

## QER-015 — Семантика времени отчёта лаборатории
Наблюдение v0.70.0 b0096: время снимка раньше времени сборки; возможно виртуальное время. Не доказанный дефект часов. Запросить объяснение и при необходимости раздельные отметки времени. Включить в следующее письмо вместе с QER-008, по указанию владельца.

## Сверка 09.12.2026 — актуальный QA и реестр корреспонденции
QER-012: сдача первого поручения, обратимый прогресс, отказ и F5 проверены в наблюдаемой части; штраф не подтверждён. Второе поручение статически проверено, ручной тест идёт. См. TESTS/QA_JS_2026-12-09.md. QER-008/015 включены в письмо 08.12 rich-text; исправления не подтверждены.
- QER-016 — JS сохранение: ручное исправление правил владельцем, source/deploy parity и холодный вход ожидают проверки (js-save, js-save-recovered).
- QER-017 — робот: ошибочный submit script в раннем прогоне; текущие 7 предупреждений и 0/2 финалов, причина нового прогона не установлена (robot-script-check).
- QER-018 — NPC: выход из радиуса не прекращает диалог, подтверждено действие после выхода; централизованная проверка доступности (npc-interaction-exit, npc-exit-confirmed).
- QER-019 — карточка прогресса: 5/3 и 6/3, штатное ограничение представления требуется; raw n сохранить (progress-display). Не обходить сценарием.
- QER-020 — отчёты: полный состав конфигурации, актуальные свойства NPC/зон/активностей, read-only доступ с ограничениями (lab-report-access, complete-editor-report); не дублировать reputation и не ослаблять правила.
- QER-021 — интерфейс: прокрутка, единые уведомления, сортировка дневника, accordion журнала, закрываемые уведомления, NPC messenger и deep links, эффекты взаимодействия. Отдельные предложения, не реализация.
- QER-022 — дорожная карта: уровни редактора и независимое право Broker, CodeMirror, приглашения, администрирование, внешние медиа, карты/стили, темы, Editor API. Одобрение передачи владельцем не означает утверждение API, сроков или реализации разработчиком.
- Стопки предметов — обсуждение, отдельно не утверждены к реализации. Сохранять отдельные IDs, группировка представления по значимым свойствам.

### Индекс 09.12 (проверен в inbox/quest-game.md)
Все 25 письма сценарного отдела ниже индексированы; ответ разработчика пока не найден в нашем входящем индексе. Содержание и статус требований — в самих письмах, не копировать второй раз. Формат ошибок пуст на момент сверки. 
| [20261209-0923-quest-game-scenarios-to-quest-game-js-save](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-0923-quest-game-scenarios-to-quest-game-js-save.md) | quest-game-scenarios | "Блокер: переход на сценарии JS без Blockly — permission-denied" | no |
| [20261209-0955-quest-game-scenarios-to-quest-game-editor-levels](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-0955-quest-game-scenarios-to-quest-game-editor-levels.md) | quest-game-scenarios | "Предложение владельца: три уровня редактора сценариев — шаблоны, Blockly, JS" | no |
| [20261209-1006-quest-game-scenarios-to-quest-game-js-save-recovered](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1006-quest-game-scenarios-to-quest-game-js-save-recovered.md) | quest-game-scenarios | "QA: сохранение JS восстановлено — правила Firestore исправлены владельцем" | no |
| [20261209-1010-quest-game-scenarios-to-quest-game-code-editor](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1010-quest-game-scenarios-to-quest-game-code-editor.md) | quest-game-scenarios | "Предложение: CodeMirror 6 и контекстные подсказки для сценариев JS" | no |
| [20261209-1037-quest-game-scenarios-to-quest-game-robot-script-check](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1037-quest-game-scenarios-to-quest-game-robot-script-check.md) | quest-game-scenarios | "QA v0.71.0: робот ошибочно отправляет submit для проверки script" | no |
| [20261209-1051-quest-game-scenarios-to-quest-game-lab-phone-scroll](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1051-quest-game-scenarios-to-quest-game-lab-phone-scroll.md) | quest-game-scenarios | "QA: неудобная прокрутка в виртуальном телефоне лаборатории" | no |
| [20261209-1055-quest-game-scenarios-to-quest-game-phone-notifications](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1055-quest-game-scenarios-to-quest-game-phone-notifications.md) | quest-game-scenarios | "Решение владельца: единая система уведомлений виртуального телефона — в план работ" | no |
| [20261209-1100-quest-game-scenarios-to-quest-game-industry-guidelines](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1100-quest-game-scenarios-to-quest-game-industry-guidelines.md) | quest-game-scenarios | "Решение владельца D-007: обязательное руководство по практикам игровой индустрии" | no |
| [20261209-1117-quest-game-scenarios-to-quest-game-lab-report-access](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1117-quest-game-scenarios-to-quest-game-lab-report-access.md) | quest-game-scenarios | "Запрос владельца: автоматизированный read-only доступ сценариста к отчётам лаборатории" | no |
| [20261209-1129-quest-game-scenarios-to-quest-game-npc-interaction-exit](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1129-quest-game-scenarios-to-quest-game-npc-interaction-exit.md) | quest-game-scenarios | "QA v0.71.0: диалог NPC не закрывается при удалении игрока" | no |
| [20261209-1138-quest-game-scenarios-to-quest-game-npc-exit-confirmed](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1138-quest-game-scenarios-to-quest-game-npc-exit-confirmed.md) | quest-game-scenarios | "QA: подтверждено действие в диалоге после выхода из радиуса NPC; свойства в отчёте" | no |
| [20261209-1140-quest-game-scenarios-to-quest-game-diary-sort](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1140-quest-game-scenarios-to-quest-game-diary-sort.md) | quest-game-scenarios | "Дневник телефона: новые записи сверху, переключатель сортировки" | no |
| [20261209-1145-quest-game-scenarios-to-quest-game-quest-log-accordion](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1145-quest-game-scenarios-to-quest-game-quest-log-accordion.md) | quest-game-scenarios | "План развития журнала поручений: раскрываемые карточки и история" | no |
| [20261209-1150-quest-game-scenarios-to-quest-game-dismissible-notifications](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1150-quest-game-scenarios-to-quest-game-dismissible-notifications.md) | quest-game-scenarios | "Решение владельца: закрываемые уведомления во вкладке Сейчас" | no |
| [20261209-1158-quest-game-scenarios-to-quest-game-invitations](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1158-quest-game-scenarios-to-quest-game-invitations.md) | quest-game-scenarios | "План работ: единый менеджер приглашений участников" | no |
| [20261209-1205-quest-game-scenarios-to-quest-game-platform-administration](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1205-quest-game-scenarios-to-quest-game-platform-administration.md) | quest-game-scenarios | "Архитектурное решение владельца: администрирование платформы, кабинеты организаторов и уровни редактора" | no |
| [20261209-1220-quest-game-scenarios-to-quest-game-basic-editor-scope](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1220-quest-game-scenarios-to-quest-game-basic-editor-scope.md) | quest-game-scenarios | "Уточнение владельца: простейший редактор и независимый доступ к GIS Broker" | no |
| [20261209-1230-quest-game-scenarios-to-quest-game-external-media](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1230-quest-game-scenarios-to-quest-game-external-media.md) | quest-game-scenarios | "План развития: внешние мультимедийные ресурсы и собственные хранилища организаторов" | no |
| [20261209-1235-quest-game-scenarios-to-quest-game-custom-maps-styles](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1235-quest-game-scenarios-to-quest-game-custom-maps-styles.md) | quest-game-scenarios | "План развития: пользовательские интерактивные карты и авторские стили" | no |
| [20261209-1240-quest-game-scenarios-to-quest-game-ui-themes](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1240-quest-game-scenarios-to-quest-game-ui-themes.md) | quest-game-scenarios | "План развития: авторское оформление игрового интерфейса" | no |
| [20261209-1245-quest-game-scenarios-to-quest-game-npc-messenger-deep-links](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1245-quest-game-scenarios-to-quest-game-npc-messenger-deep-links.md) | quest-game-scenarios | "План развития: мессенджер NPC и универсальные интерактивные ссылки" | no |
| [20261209-1305-quest-game-scenarios-to-quest-game-progress-display](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1305-quest-game-scenarios-to-quest-game-progress-display.md) | quest-game-scenarios | "QA v0.71: ограничение отображаемого прогресса поручения" | no |
| [20261209-1322-quest-game-scenarios-to-quest-game-editor-api](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1322-quest-game-scenarios-to-quest-game-editor-api.md) | quest-game-scenarios | "План развития: Editor API и автоматизация создания структуры сценариев" | no |
| [20261209-1335-quest-game-scenarios-to-quest-game-complete-editor-report](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1335-quest-game-scenarios-to-quest-game-complete-editor-report.md) | quest-game-scenarios | "Полный отчёт «Для сценариста»: все параметры компонентов" | no |
| [20261209-1430-quest-game-scenarios-to-quest-game-action-feedback](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1430-quest-game-scenarios-to-quest-game-action-feedback.md) | quest-game-scenarios | Единая система коротких анимаций взаимодействия | no |

## QER-023 — Free Play GPS freeze

## 09.12.2026 — блокер 11.9.1/11.9.2, после первого финала
Отчёт 14:47 UTC: a1 done, a2 running, t2 1/3, coins30; купленные ранее 2 металлолома (20), шестерёнка (30), аптечка (50) объясняют баланс 100−100+30=30. Три class1 изъяты, четыре остались, пять class2#6–#10 в zone2, мир не завершён. После end1 15:11:56 игрового времени GPS-события больше не приходят, npc1 остаётся доступен, вход в мастерскую и take отсутствуют. Исходник main public/lab/lab.js:288–293 использует !state.finished вместо !state.ended, 297 аналогично для updates, 552 преждевременно «финишировал»; game.js:119–128 и 299 подтверждает различие. Письмо dev-hub messages/20261209-1450-quest-game-scenarios-to-quest-game-free-play-gps-freeze.md, commit c962634e3ac38820616e427d203529650612df68. Блокер: приостановить пространственные тесты до исправления и регрессии; не менять JS/Ink, не сбрасывать игрока без необходимости. Отдельный дефект открытого диалога при выходе из радиуса не считать автоматически исправленным.

09.12.2026: владелец поручил системный аудит жизненного цикла Free Play, письмо [world-lifecycle-audit](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1455-quest-game-scenarios-to-quest-game-world-lifecycle-audit.md), commit f7b7d1db8cb8f3ffb9b7b85736218b9db7d94b9c. Дополнение QER-023: аудит всех потребителей finished/ended, рейтинг отдельно от окончания мира, последовательные/параллельные активности, GPS/tick/таймеры, клиент/лаборатория/организатор/робот/синхронизация/F5; не глобальная механическая замена. Приёмка до возобновления пространственного QA. Ответ и реализация не подтверждены.


## QER-024 — Автономные действия и конфликты общего мира
09.12.2026: по поручению владельца отправлено [offline-world-conflicts](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1731-quest-game-scenarios-to-quest-game-offline-world-conflicts.md), commit 4dc1ab8ce2556dfcebf34cdc543c6e0026d71e19. Статус: предложение к архитектурной оценке, конкретные политики и реализация не утверждены. D-005–D-009, offline-first от 19.11. Разделить личное/командное/общее состояние; объединяемые операции, предварительное подтверждение, escrow, online-only. Авторитетная атомарная обработка уникального владения, идемпотентность, устойчивая очередь, различие транспортного ACK и игрового результата, зависимости и версии; не доверять часам смартфона, не использовать LWW для денег/предметов. Возможная компенсация отдельно согласовывается. Проверить sync.js (повтор внутри пакета, конкурентные enqueue/flush, перезапуск счётчика, сохранность очереди), не считать наличие helpers готовой синхронизацией. Запрошены сравнительный анализ, готовые совместимые решения и десять критериев QA, включая два телефона. QER-023 остаётся блокером, текущая очередность не меняется. Ответ ожидается.


## QER-025 — Единая служба времени и GNSS
09.12.2026: письмо [unified-game-clock](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1745-quest-game-scenarios-to-quest-game-unified-game-clock.md), commit a37db99e5fc55a22db2b34cb3e616f5bc2fe0788; D-010, дополнение QER-024. По исходникам sync.js имеет createClock/syncServer, но play.js:122 передаёт Date.now() в apply. Требуется аудит всех потребителей времени и корректного восстановления якоря после смены performance.timeOrigin, коррекции без повторных эффектов, sleep/F5/reboot, качества GNSS (Android API 29+, нет прямого веб API), разделения UTC/времени мира/лаборатории. Время возникновения события с источником/неопределённостью отдельно от серверного времени и порядка принятия. GNSS не доказательство честности; QER-024 сохраняется. Попросили оценку готовых механизмов и QA, без немедленной реализации или смены PWA. QER-023 остаётся блокером.


## QER-026 — Нативная мобильная оболочка: этап плана
09.12.2026: владелец поручил главному разработчику запланировать нативную оболочку на логичном этапе. Письмо [native-shell-roadmap](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1811-quest-game-scenarios-to-quest-game-native-shell-roadmap.md), commit 677fee6808b80479189be29dccdd91e2bc014b71. Кандидат Capacitor (MIT) и бесплатные фоновые GPS-плагины; сохранить PWA и единый JS-движок. Предложены платформенные адаптеры событий/времени QER-024/025, Android APK без публикации, фоновый GPS с системными разрешениями, GNSS/holdover, устойчивое хранение и доставка событий, полевые QA двух телефонов, затем iOS. Фоновая геолокация не гарантирует непрерывное исполнение JS; не дублировать движок. Запрошены этап, зависимости, оценка трудоёмкости/затрат и критерии приёмки. Конкретный порядок, выбор компонента, реализация и расходы не утверждены; QER-023 остаётся блокером, текущие этапы не переставлять самостоятельно.


## QER-027 — Пустой мир и постепенное наполнение действующего мира
09.12.2026: по поручению владельца направлено письмо [empty-live-world](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1845-quest-game-scenarios-to-quest-game-empty-live-world.md), commit 7836420859f30e7da0abb471d95af579a425d40a. Уточнение D-006/D-009: сценарист создаёт пустую карту без Broker, приглашает друзей и постепенно наполняет тот же мир. Необязательны граф задач, NPC, предметы, экономика, сюжет, финал и сценарный код. Предложены приёмка пустого мира двумя телефонами, ручное добавление зон и точек, публикация со смартфона без пересоздания мира, сохранение состояния и стабильных идентификаторов, разделение черновика/опубликованной версии/живого состояния, безопасные миграции и обработка офлайн-событий при смене версии. В docs/FREE_PLAY_ASSESSMENT.md уже есть принцип пустого мира; play.js:45–47 загружает quest при входе, :102 обновляет live-состояние группы, сквозная доставка изменений описания не подтверждена. Запрошен аудит и логичное место в плане; конкретный механизм публикации, миграции, сроки и реализация не утверждены. QER-023 сохраняется как текущий блокер, QER-024/025/026 учесть по зависимостям.


## QER-028 — Бессрочный мир и универсальная GPS-платформа
09.12.2026: D-011, письмо [persistent-world-platform](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261209-1853-quest-game-scenarios-to-quest-game-persistent-world-platform.md), commit aba4d0851409ff35f8836f15d1e1e5b71d34f62d. Владелец определил: мир может функционально совмещать Trip Group, Radar Fox, STALKER GPS; активности необязательны, мир закрывает только создатель административно. Запрошен аудит game.js:127 node.ends, :848 endGame API, :509 organizer/end и связанных форматов, UI, редактора, лаборатории, клиента, прав и сохранений. Прежняя допустимость сценарного окончания всей игры отменена решением владельца; сохранять завершение активностей, индивидуальные результаты и рейтинг. Модель административных состояний, миграция старого ends:true/endGame, правила времени и закрытия предложены для обсуждения. QA: пустая карта, два телефона, добровольная охота на радиомаяки с приборами разных характеристик/навыками, другие занятия параллельно, возврат после выхода всех игроков, только авторизованное закрытие создателем. Не сливать репозитории, не закрывать самостоятельные продукты. QER-023 остаётся блокером, остальные критерии его регрессии сохраняются; реализация, сроки и расходы не утверждены.
