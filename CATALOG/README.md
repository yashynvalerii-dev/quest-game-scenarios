# Каталог сценариев Quest Game

Студия (страница организатора → «📚 Каталог сценариев») читает отсюда `catalog.json` и импортирует сценарий одной кнопкой
(решение владельца 2026-12-30). Каталог — в открытом репозитории; сценарий с местами у домов тестировщиков сюда не кладём —
он остаётся в закрытом.

## Как добавить сценарий
1. Папка `items/<slug>/` (латиница, цифры, дефис): `quest.json` — сам сценарий (последняя версия), `meta.json` — карточка.
2. `node CATALOG/TOOLS/build-catalog.mjs` → обновится `catalog.json`. Коммит обоих.

Новая версия — заменить `quest.json` и поднять `version`/`updated` в `meta.json` (старые версии — в истории Git).

## meta.json
```json
{"slug": "echo-cycles-brand", "title": "Эхо периметра · замкнутые циклы", "icon": "📡",
 "description": "1–2 строки, до 220 знаков", "section": "training | demo | quest", "area": "Аэродром Brand",
 "author": "claude | scenarist", "status": "draft | lab | field", "version": "0.2.0", "updated": "2026-12-27"}
```
`status`: `draft` — черновик, `lab` — пройден в лаборатории, `field` — сыгран на местности.
