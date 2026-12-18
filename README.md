# Home automation localization replay

Run `python3 -m http.server 8080 --bind 127.0.0.1` from the repository root and visit [the local preview](http://127.0.0.1:8080/). Choose a market to inspect a small thermostat view. Underlined labels fall back to American English. Search the catalog by key or message to compare source and target. The thermostat is a demo. It controls no devices.

This independent CoRoid benchmark uses the [Home Assistant frontend](https://github.com/home-assistant/frontend) English catalog, distributed under the [Apache License 2.0](LICENSE). Home Assistant and its contributors do not sponsor this experiment. Translations in this repository are experimental and have no upstream endorsement.

## Source and changes

Each snapshot comes from `src/translations/en.json`. See [the current source record](upstream.json) for the exact revision and SHA-256 digests. The replay formats JSON, moves key references into `references.json` and keeps only direct messages under `locales/en-US.json`. Upstream translations are excluded. Target catalogs start empty. The preview, project configuration and experimental translations are additions to this repository.

| English revision                                                                                                              | Direct messages | References | Added | Edited | Retired |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------: | ---------: | ----: | -----: | ------: |
| [October](https://github.com/home-assistant/frontend/blob/b0f498b5d3a352c77991a037f3e3041b61147819/src/translations/en.json)  |           8,657 |        708 | 8,657 |      0 |       0 |
| [November](https://github.com/home-assistant/frontend/blob/c8f6a9ef77e22a31342b0b9e95950365c148472b/src/translations/en.json) |           9,259 |        753 |   657 |     69 |      55 |
| [December](https://github.com/home-assistant/frontend/blob/917143b1f0fa014976ee1e282d5eeba05acf3395/src/translations/en.json) |           9,762 |      1,695 |   544 |    109 |      41 |

The baseline launches Swedish and Japanese. Expansion adds ten markets including Saudi Arabia and Israel. Two later releases test additions, edits and removals. Each direct message is scored separately for each market. Missing text, copied English, invalid placeholders and changed meaning are different outcomes. Identical text can be correct. The preview illustrates layout and fallback behavior on selected labels. The full catalog is evaluated separately.
