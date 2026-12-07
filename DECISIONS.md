# Decision register

## D-001 — Public/private separation
**Status:** working organization decision, based on owner's two created repositories; further policy refinements require approval.
**Date:** 2026-11-21
**Problem:** make scenario memory cross-chat and cross-assistant while protecting spoiler and unpublished material.
**Alternatives:** all-public; all-private; split.
**Selected baseline:** public shared mechanics/docs and private spoiler-sensitive material.
**Consequences:** cross-repo references need stable IDs; public files must never copy confidential contents.
**Validation:** repository metadata confirms public/private visibility and write permissions.
**Rollback:** consolidate via explicit owner decision; do not change visibility automatically.

## D-002 — Node-RED as scenario-authoring environment
**Status:** prototype validated, runtime contract NOT approved.
**Evidence:** Worldmap GeoJSON polygons for Broker buildings, selection via HTTP link, `quest.map.objectSelected` and `quest.task.activate` visible in Node-RED Debug.
**Open:** engine compatibility, GPS logic, safe validation/export, UI integration with map.
**Note:** Node-RED flow JSON is not itself an independently executable Quest Game game package.

## D-003 — Основная среда Blockly
**Статус:** решение владельца 29.11, сообщено главным разработчиком; реализация заявлена в основном проекте.
**Выбор:** собственная среда Blockly с картой и JS вместо развития Node-RED; старые схемы, импорт, справка и исправления сохраняются.
**Основание:** https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261129-1804-quest-game-to-quest-game-scenarios-editor-direction.md
**Проверка:** план работ и STATE основного проекта; независимый аудит всех возможностей не выполнен. D-002 сохраняется как исторический прототип, не текущая стратегия. Откат архитектуры — только решение владельца и главного разработчика.

## D-004 — Три слоя и нейтральность к вселенным
**Статус:** решение владельца 29–30.11, документировано разработчиком.
**Выбор:** универсальные примитивы в движке; сценарные правила из кубиков; повторяемые рецепты К5 как данные библиотек по вселенным, не код движка.
**Основание:** https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261129-1911-quest-game-to-quest-game-scenarios-universes.md ; https://github.com/yashynvalerii-dev/quest-game/blob/main/STATE.md
**Проверка:** рецепты К5 заявлены в v0.28.0; тестировать одинаковый механизм минимум в двух вселенных. Откат — только по решению владельца. Сценарный отдел не меняет движок.

## D-005 — Проверенные практики игровой индустрии; отказ от костылей
**Дата:** 2026-12-07.
**Статус:** обязательное решение владельца для сценарного отдела, действует с момента утверждения.
**Проблема:** временные обходы ограничений движка, дублирование данных и логики усложняют сценарии, тестирование и повторное использование.
**Альтернативы:** обход ограничения на уровне сценария; адаптация проверенного механизма; собственная архитектура при отсутствии подходящего решения.
**Выбор:** сначала изучать зрелые игровые движки, диалоговые системы, официальные API и готовые бесплатные библиотеки с подходящими лицензиями (MIT/BSD/Apache/ISC согласно политике проекта). Предпочитать проверенные архитектурные практики и адаптировать их без нарушения контрактов. Не считать распространённый приём формальным стандартом, если он им не является.
**Обязательный порядок:** до реализации оценить решение и сообщить владельцу, если оно нестандартно, является обходом, дублирует данные/правила либо скрывает дефект движка. Предложить проверенные альтернативы, источники, ограничения и последствия. Собственное решение — только при отсутствии подходящего проверенного аналога, с обоснованием и явным согласованием владельца. Костыли не реализовывать. Если нужного примитива нет — сформулировать техническую потребность и передать главному разработчику, а не обходить ограничение в рабочем сценарии. Изолированные диагностические пробы не выдавать за производственную архитектуру.
**Классификация:** 🟢 проверенная практика; 🟡 обоснованная адаптация; 🟠 собственное решение (обсуждение и согласование до реализации); 🔴 костыль/архитектурный дефект (остановить и сообщить владельцу).
**Пример:** Ink отвечает за диалог; Blockly — за игровые правила; таблицы — единый источник данных; библиотека — повторное использование функций. Вызов функций через штатные EXTERNAL-механизмы Ink предпочтительнее копирования цен в переменные-посредники. Мост Ink–Blockly согласован владельцем и передан разработчику: https://github.com/yashynvalerii-dev/dev-hub/blob/main/messages/20261207-1130-quest-game-scenarios-to-quest-game-ink-blockly-bridge.md . Реализация и приёмка моста на момент этого решения не подтверждены.
**Проверка:** при каждом новом механизме фиксировать выбранный подход, источники, альтернативы, статус согласования и результаты испытаний. Не выдавать наличие библиотеки или успешную статическую проверку за доказательство работоспособности.
**Граница полномочий:** основной движок и сторонние репозитории остаются только для чтения; технические изменения выполняет главный разработчик. Изменение этой политики — только явным решением владельца.
