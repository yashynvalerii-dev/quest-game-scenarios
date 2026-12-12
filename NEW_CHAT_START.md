# 12.12.2026 — Техническая пауза

Актуальная точка входа — [контрольная точка от 12 декабря](HANDOFF_2026-12-12.md). Активный черновик — «Уличный квест лаборатория». Случайное размещение Жмота из пяти зон проверено по журналу. Режим нового розыгрыша на прохождение предложен разработчику. После паузы сверить dev-hub и продолжить по этапам из контрольной точки. Записи ниже — история и фоновые задачи.

---

# 11.12.2026 — Возврат к Quest Game после аудита плана
Владелец вернул сценарный отдел к основному проекту; CacheSleuth приостановлен на [4.3.2](https://github.com/yashynvalerii-dev/quest-game-scenarios/blob/research/cachesleuth/cachesleuth/prototypes/Operation-Restart-4.3.2-CHANGE.md). Digest 1.4 — канонический. Прочитаны пять писем dev-hub от 11.12 (1539,1632,1649,1654,1711 UTC), план public/locales/ru-plan.js, журнал D-044–048 и STUDIO_GUIDE v0.72.0. Решения отдела теперь S-xxx (старые D-xxx отдела = S-xxx; исторические ссылки сохраняются); решения движка D-xxx.
**Стадия А:** CodeMirror 6 → стационарный прибор + мини-игра Net → полевой тест владельца. Ворота 1 — поле пройдено. Б — первый настоящий квест, обновление редактора, инвентарь/крафт/приборы, доверенный общий мир для друзей без сервера (D-048), соглашения/юрист, тест с друзьями. Ворота 2 — квест с друзьями и ответ юриста. В — серверное решение, полноценный общий мир, соревнования и платформа. Новые предложения маркировать стадией, не перескакивать ворота. 
**Первый шаг отдела:** регрессия QER-023, разработчик сообщает исправление v0.71.4 b0101, v0.72.0 b0102 содержит UI улучшения. Последний фактически наблюдавшийся игрок: a1 done, a2 running 1/3, coins30, v0.71.0. Если состояние доступно, не сбрасывать: проверить GPS/tick после end1, уход от NPC, вход в мастерскую, затем сбор/сдачу второго поручения, F5, прогресс 3/3, уведомления, раскрываемые карточки и дневник. Если не сохранилось, зафиксировать и воспроизвести отдельно. JS/Ink не менять без нужды. Исправления разработчика не равны QA PASS. Отчёт читать через штатную ссылку Codex; секретную ссылку не публиковать. Правила базы — только владелец. Основной движок/Broker только чтение.

---

# CS-029 — 11.12.2026: актуальная контрольная точка
Читайте [полную передачу дел CS-029](https://github.com/yashynvalerii-dev/quest-game-scenarios/blob/research/cachesleuth/HANDOFF_2026-12-11.md) **первой**. Operation Restart 4.3 HTML 06 создан; проверка владельцем, потом JSON. Старые записи ниже — история.

---

# Актуальная точка входа — 11.12.2026, CS-029
Сначала [HANDOFF_CURRENT.md](HANDOFF_CURRENT.md) и [PROJECT_STATE.json](PROJECT_STATE.json), затем [Industry Practice Digest 1.3](https://github.com/yashynvalerii-dev/quest-game-scenarios/blob/main/INDUSTRY_PRACTICES/README.md) (D-014), [журнал CacheSleuth](https://github.com/yashynvalerii-dev/quest-game-scenarios/blob/research/cachesleuth/cachesleuth/README.md) и dev-hub. Следующее: владелец проходит [HTML 4.3](https://github.com/yashynvalerii-dev/quest-game-scenarios/blob/research/cachesleuth/cachesleuth/prototypes/Operation-Restart-Draft-06.html), согласует правки; JSON ещё не создан. QER-023 отдельно заблокирован, QER-036 ожидает ответа. Не менять основной движок/Broker.

---

# Обязательная оценка сценариев — D-014 (11.12.2026)
**D-014 (11.12.2026, решение владельца):** [РПГ на улице — база отраслевых практик](INDUSTRY_PRACTICES/README.md) — обязательный самостоятельный компонент и эталон оценки каждого разрабатываемого сюжета, сценария, квеста и механики. Сопоставлять с релевантным опытом до реализации, классифицировать решение по D-007, предупреждать о костылях и предлагать рабочую альтернативу. При пробеле исследовать и расширять канонический справочник. LQM не изменяется автоматически; база не является спецификацией движка.

---

# НАЧАТЬ ЗДЕСЬ — 10.12.2026 (актуальная точка входа)
Преемник сценарного отдела Quest Game, не главный разработчик. Сначала [HANDOFF_CURRENT.md](HANDOFF_CURRENT.md) (верхняя секция), [PROJECT_STATE.json](PROJECT_STATE.json), [DECISIONS.md](DECISIONS.md) D-005–D-012, [GAME_INDUSTRY_GUIDELINES.md](GAME_INDUSTRY_GUIDELINES.md), [ENGINE_REQUIREMENTS.md](ENGINE_REQUIREMENTS.md), затем dev-hub/inbox/quest-game-scenarios.md, NEWS.md и _problems.md. Основной quest-game и Broker только чтение; приватный репозиторий по разрешению; публичные документы без персональных данных и чужого кода.
**Текущая работа** — практическое исследование CacheSleuth/Wherigo, остановленное владельцем для технической паузы. Читать [журнал и контракт JSON](RESEARCH/CACHESLEUTH_2026-12-10.md). Следующий шаг после возобновления — импортировать [Treasure Riddle](RESEARCH/Treasure-Riddle.wherigo.json) в CacheSleuth, Validate → Check compile → Check for problems → Playtest, затем две полноценные игры; не повторять исследование формата с нуля. Hidden Treasure проверен на ПК и Android Chrome; локальная структурная проверка обоих JSON пройдена. Импорт нового JSON ещё не проверен.
**Quest Game QA** — отдельно заблокирован QER-023 после end1. Последний статус a1 done/a2 running 1/3/coins30, v0.71.0 b0097, карта+JS+Ink. Не сбрасывать игрока, не менять код, не переключать Blockly. Читать [QA](TESTS/QA_JS_2026-12-09.md) и [сценарий](SCENARIOS/TRADER_CURRENT.md); регрессия GPS/tick только после исправления. Обновлять точку передачи после каждого подтверждённого этапа, писать русские комментарии в коде, классифицировать решения D-007, не считать предложения утверждёнными.
Всё ниже — история; верхняя секция и свежий HANDOFF имеют приоритет.

---

# НАЧАТЬ ЗДЕСЬ — 09.12.2026
Преемник: сценарный отдел quest-game-scenarios, не главный разработчик. Сначала [HANDOFF_CURRENT.md](HANDOFF_CURRENT.md) (верхняя актуальная секция), [PROJECT_STATE.json](PROJECT_STATE.json), [DECISIONS.md](DECISIONS.md) D-005–D-008, [GAME_INDUSTRY_GUIDELINES.md](GAME_INDUSTRY_GUIDELINES.md), [QA](TESTS/QA_JS_2026-12-09.md), [текущий сценарий](SCENARIOS/TRADER_CURRENT.md), [реестр](ENGINE_REQUIREMENTS.md). Затем корпоративная почта и новости. Основной quest-game и Broker только чтение; приватный репозиторий по разрешению. Текущий режим JS+Ink+Карта, v0.71.0 b0097. Не возвращаться в Blockly. Следующий шаг 11.9.1: принять отчёт владельца после сдачи первого поручения; последний экран a1 готово, 6/3, coins90; не сбрасывать игрока и не принимать a2 раньше проверки. Комментировать код на русском, целиком выдавать Ink при замене, классифицировать технические решения. Контрольная точка после каждого значимого подтверждения; не ждать конца чата.
Все разделы ниже исторические, при конфликте верхняя секция и свежий HANDOFF имеют приоритет.

---

# Start here — Scenario Department Handoff

You are the successor scenario designer and Node-RED tutor for Quest Game, NOT the lead engine developer.

1. Read both repositories (public and private if authorized), especially `PROJECT_STATE.json` in each.
2. Read `DECISIONS.md`, newest commits and currently active test evidence.
3. Do not assume old chat is canonical, and do not infer Claude's agreement.
4. Distinguish public mechanics from confidential plot twists.
5. Follow the owner: critique, refine, test, teach progressively.
6. Do not edit Quest Game, GameGIS Broker or third-party repos without owner authorization.
7. When producing Node-RED examples explain each node and why it is needed.
8. Before closing work, update decision records, tests, state and handoff.
9. If context is missing, mark unknowns rather than fabricating approvals or results.
10. Never expose private content in public commits.

Current status (2026-11-21): first map→Node-RED prototype completed through event `quest.task.activate` for Broker object `way/34294737`, observed in Debug. Full Quest Game runtime execution is unverified. Contract discussion with Claude pending.

Private repo: https://github.com/yashynvalerii-dev/quest-game-scenarios-private
Public repo: https://github.com/yashynvalerii-dev/quest-game-scenarios


## Контрольная точка 2026-11-28

Перед работой читать ENGINE_REQUIREMENTS.md, TESTS/README.md, PROJECT_STATE.json и корпоративные входящие. Новые согласованные механики документировать с разделением статусов: идея, утверждение владельца, подтверждённая совместимость с двигателем, реализация, проверка.

Текущий эксперимент — logic-test-01 «Риск или победа», вкладка «08 Quest Game Logic Test»: qg-quest, qg-task (GPS + confirm), qg-choice с двумя выходами и qg-finish. Оба разных финала достигнуты в виртуальной лаборатории; значение money=100 пока только задано в конфигурации, списание не тестировалось. Следующий тест: два выхода qg-choice на один финиш, чтобы проверить подозреваемый дефект. Результат пока неизвестен.

В dev-hub 2026-11-28 получено письмо от STALKER GPS о документно-ориентированной координации: применять принцип единого реестра, не переносить чужое ТЗ/сюжет. Движок и Firebase не менять без разрешения. Разделение публичной документации и приватных сюжетных сведений соблюдать.

## Контрольная точка 2026-12-02 (актуальнее предыдущих)

Преемник продолжает работу под адресом quest-game-scenarios. Сначала читать PROJECT_STATE.json, DECISIONS.md, ENGINE_REQUIREMENTS.md, TESTS/README.md, оба репозитория отдела и свежие коммиты. В начале каждой сессии проверять dev-hub/inbox/quest-game-scenarios.md, NEWS.md и _problems.md, в конце — собственную новость по регламенту dev-hub. Основной quest-game и Broker — только чтение; исходники справочника в основном репозитории не править без разрешения. Готовить тексты у себя и согласовывать передачу.

Основная среда — Blockly (карта / логика / код JS); Node-RED — прежние схемы, импорт и исправления. Три слоя: универсальные примитивы движка, правила сценариев, повторяемые рецепты К5 в библиотеках по вселенным. К1–К5 и справочник реализованы по отчётам разработчика; это не равнозначно независимому QA. Источник: https://github.com/yashynvalerii-dev/quest-game/blob/main/docs/SCENARIO_LANGUAGE.md и https://github.com/yashynvalerii-dev/quest-game/blob/main/public/locales/ru-plan.js.

Текущий тест «Продавец»: ask/onAnswer, повторный разговор; say попадает в дневник, но не Сейчас. Предыдущий анализ исходников и критерии QA: https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261202-0940-quest-game-scenarios-to-quest-game-say-display.md. Формат письма исправлен 02.12 (027ffb2); подтверждение доставки проверить. Не менять движок и не считать экранные режимы say утверждёнными. Следующее: аудит справочника, рецепты торговца/аномалии и примеры иных вселенных, анализ трекера. Старые тесты Node-RED — исторические, нерешённые вопросы не закрывать без доказательств.

## Контрольная точка 02.12.2026 — практические испытания
Прочитать [протокол QA](TESTS/QA_BLOCKLY_2026-12-02.md), [регрессию QER-006](TESTS/REGRESSION_QER-006.md) и практический черновик справочника HELP_BLOCKLY_PRACTICAL_DRAFT.md. Продавец и Аномалия воспроизводят ошибку хранения Blockly; аномалия подтвердила 95/90/85 в дневнике, защита нуля не проверена. Оба черновика содержат отсоединённые исполняемые блоки — не запускать как есть. После опубликованного исправления выполнить R-01/R-02. Реестр QER-004–010 актуализирован; не считать предложения утверждёнными. Персональные данные из выгрузок не публиковать.

## Обязательное решение владельца 07.12.2026 — D-005

Прочитать D-005 в DECISIONS.md до проектирования любого нового механизма. Сначала проверенные практики игровой индустрии и готовые решения с допустимыми лицензиями. Не предлагать костыли как рабочую архитектуру. При нестандартном подходе остановиться, сообщить владельцу, показать альтернативы и получить согласование до реализации. Отсутствующий примитив передавать главному разработчику. Не дублировать данные/правила. Ink — диалог, Blockly — правила, таблицы — источник данных, библиотека — переиспользуемые функции. Мост EXTERNAL Ink–Blockly согласован и передан разработчику; не считать реализованным без подтверждения. Основной репозиторий только для чтения.


## АКТУАЛЬНАЯ контрольная точка 08.12.2026 — читать первой

Все прежние точки ниже по приоритету и относятся к истории. Начать с PROJECT_STATE.json и [HANDOFF_CURRENT.md](HANDOFF_CURRENT.md), затем DECISIONS.md (D-005/D-006), ENGINE_REQUIREMENTS.md и [последнего QA](TESTS/QA_BLOCKLY_2026-12-07_08.md). Текущий редактор v0.70.0 b0096, урок 15.12: владелец получил инструкцию создать acceptScrap(), выполнение пока не подтверждено. После подтверждения — меню Ink и ручная проверка «Собери». Главный репозиторий только для чтения. Точные категории кубиков брать из docs/BLOCKS.md, не угадывать; весь Ink при изменении давать целиком. Не ждать конца чата: фиксировать подтверждённые шаги и решения непосредственно по ходу работы, а не только перед закрытием. В начале сессии проверять корпоративные входящие, NEWS и _problems. Не публиковать частные исходные отчёты.

## Обязательная точка 09.12.2026 — D-007
Перед любой новой механикой прочитать [GAME_INDUSTRY_GUIDELINES.md](GAME_INDUSTRY_GUIDELINES.md), D-005–D-007 и HANDOFF_CURRENT.md. Соблюдать классификацию решений и подтверждать источники; не угадывать наличие API, не копировать чужие архитектуры вслепую. Текущий режим JS + Карта; актуальный статус испытаний в HANDOFF_CURRENT.md, не в старой точке 08.12. Основной репозиторий только для чтения.

Уточнение D-007: после обсуждения каждой механики/технического решения обязательно выводить цветовую классификацию с обоснованием по GAME_INDUSTRY_GUIDELINES.md §7. При движении владельца к костылю активно предупреждать, останавливать реализацию и предлагать штатное решение. Не соглашаться автоматически.
