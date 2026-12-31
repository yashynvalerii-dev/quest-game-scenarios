# Quest Game — актуальная точка 15.12.2026
Начало работы: [NEW_CHAT_START.md](NEW_CHAT_START.md) → [HANDOFF_CURRENT.md](HANDOFF_CURRENT.md) → [PROJECT_STATE.json](PROJECT_STATE.json). Активный сценарий — [«Эхо периметра» 0.3.2](SCENARIOS/FORST_ZINNA/README.md). Техническая пауза до команды владельца. Основной движок ведёт главный разработчик.

---

# Quest Game — Scenario Department

Public documentation and reusable scenario mechanics for Quest Game.

## Mission
The scenario department turns the owner's ideas into well-defined game scenarios and reusable Blockly recipes, tests for contradictions and exploits, and teaches the owner visual programming.

## Responsibilities
- Owner: sets creative direction and approves decisions.
- Scenario department (ChatGPT): narrative design, mechanics, constructive criticism, Blockly learning material, help drafts, tracker analysis, scenario contracts; legacy Node-RED support.
- Lead developer (Claude): main Quest Game runtime and integration; coordination via dev-hub; individual proposals must not be described as agreed without evidence.
- GameGIS Broker: geographical dataset; source geometries and identities belong to the geographical layer.

## Source of truth
Read `PROJECT_STATE.json`, `DECISIONS.md`, `NEW_CHAT_START.md`, and latest commits at the start of each session. GitHub committed files take priority over chat history. Mark tentative decisions as proposals. Never treat drafts as approved.

## Privacy boundary
This repository is PUBLIC. Do not include spoilers, unreleased answers, personal information, tokens, private addresses, or secret scenario mechanics. Keep these in the private sibling repository.

Private companion: `yashynvalerii-dev/quest-game-scenarios-private` (access required).

## Historical engineering prototype (2026-11-21)
- Node-RED 5.0.10 on Windows; worldmap extension 5.9.2.
- Broker geometries rendered on Worldmap; example selected ID `way/34294737`.
- Experimental HTTP object-selection emits `quest.map.objectSelected`; Node-RED Switch test emits `quest.task.activate`.
- These are prototype event names, NOT an approved Quest Game runtime contract.
- Only a proof of event processing exists; live GPS geofencing and export/runtime support are NOT verified.

## Index
- `PROJECT_STATE.json`: live project state
- `ENGINE_REQUIREMENTS.md`: central index for Node-RED/engine compatibility questions, reproducible laboratory findings and requests to the lead developer
- `NEW_CHAT_START.md`: succession instructions
- `DECISIONS.md`: design decision register
- `CONTRACTS/README.md`: proposals for game-data contracts
- `NODE_RED/README.md`: learning and prototype notes
- `SCENARIOS/README.md`: public reusable scenarios
- [Прозвища NPC](SCENARIOS/CATALOGS/stalker-npc-names.ru.json) (схема 2: 10 ролей по 12 прозвищ, у каждого вес 1–3 и метки игры; подборщик [pick-name.mjs](SCENARIOS/CATALOGS/TOOLS/pick-name.mjs) выбирает по весу и предпочтениям сценария, по зерну игрока, без повторов) и [названия точек](SCENARIOS/CATALOGS/stalker-point-names.ru.json) — пополняемые русскоязычные коллекции. Для точки выбирайте префикс своего типа и позывной либо подтверждённый ориентир. Поле `requires` обозначает требование к месту, ключи каталога не являются тегами Broker. Выбранные имена сохраняются на прохождение.
- [Названия зданий](SCENARIOS/CATALOGS/stalker-building-names.ru.json) — типы зданий, вымышленные компании, собственные и кодовые названия, имена вымышленных учёных. Выбирайте тип для сюжетной роли здания, затем совместимую коллекцию из `namePools` и её шаблон. Сохраняйте итоговое название на прохождение.
- [Названия комплексов зданий](SCENARIOS/CATALOGS/stalker-building-complex-names.ru.json) — типы и собственные названия для зданий, объединённых в один объект карты. Шаблоны, компании и имена учёных берутся из файла, указанного в `sharedCatalog`. Для `proper` используется коллекция комплекса. Итоговое название назначается всему контуру и сохраняется на прохождение.
- `TESTS/README.md`: empirical outcomes, not claims

## Обязательный инженерный принцип (2026-12-07)

Сначала проверенные практики игровой индустрии и готовые совместимые бесплатные решения. Костыли и собственные обходы не допускаются. При нестандартном решении или недостатке API сообщать владельцу до реализации, обосновывать альтернативы и согласовывать собственную разработку. Единый источник данных, разделение ответственности и повторное использование обязательны. Полный регламент — [D-005](DECISIONS.md#d-005--проверенные-практики-игровой-индустрии-отказ-от-костылей).

## Operating protocol
1. Capture user's idea verbatim in a draft.
2. Review for logic, player experience, safety, feasibility, and conflicts.
3. Draft state diagram, Blockly blocks and events; Node-RED only for legacy tests.
4. Explicitly distinguish proposed, tested and approved.
5. Have owner approve key decisions.
6. Coordinate required contracts with lead developer when available.
7. Update documentation, project state and succession note after work.
8. Avoid modifying other projects without explicit permission.

License: not selected. Public visibility does not itself grant reuse rights.

## Document-first communication (2026-11-28)

A cross-project recommendation from STALKER GPS proposes a stable registry of technical needs linked to owner decisions, implementation evidence, acceptance tests and changelogs, with short dev-hub summary messages. We adopt the lightweight **index principle**, not the other team's document structure or its gameplay requirements. Our existing `DECISIONS.md`, `TESTS/README.md` and project state remain canonical for their respective purposes. Reference: [corporate message](https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261128-1206-stalker-gps-scenarios-to-quest-game-scenarios-document-first-workflow.md).

## Current direction (2026-12-02)

Blockly studio is the primary environment. K1–K5 and help are reported implemented by lead developer; verify behavior in lab, not merely from release notes. The scenario department owns reusable recipes, scenario design, help drafts and tracker analysis. Read the updated PROJECT_STATE.json and NEW_CHAT_START.md before following historical Node-RED instructions. Current QA: player messages via say (diary vs Now). See ENGINE_REQUIREMENTS.md and TESTS/README.md. Main project read-only. Source: https://github.com/yashynvalerii-dev/quest-game/blob/main/docs/SCENARIO_LANGUAGE.md.


## Актуальная точка 08.12.2026

[HANDOFF_CURRENT.md](HANDOFF_CURRENT.md) — точка продолжения урока и актуальная конфигурация. [QA 07–08.12](TESTS/QA_BLOCKLY_2026-12-07_08.md) — результаты и ограничения. Blockly/Ink, Free Play, торговля и диагностический засев вручную проверены; автоматический зачёт пока проверен только по конфигурации. v0.70.0 b0096. Следующее: подтвердить acceptScrap и подключить диалог. D-006 отделяет цели игрока от устройства мира. Старые разделы выше — история. Обновлять точку продолжения после значимых изменений, не ждать окончания чата.

## Обязательное руководство 09.12.2026
Перед проектированием новых механик читать [GAME_INDUSTRY_GUIDELINES.md](GAME_INDUSTRY_GUIDELINES.md) (D-007). Это утверждённое владельцем развитие D-005, включая проверку источников, лицензий, альтернатив и QA. Включение в основной проект ожидает подтверждения главного разработчика.

## Опыт игровой индустрии

[База проверенных подходов и референсов](RESEARCH/INDUSTRY_PRACTICES/README.md) · [Обязательный стандарт проектирования](RESEARCH/INDUSTRY_PRACTICES/DESIGN_STANDARD.md). Применять перед созданием сценариев и рецептов; не дублировать штатные механизмы.
