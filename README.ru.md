<div align="center">

# Chat Agent

**Поговорите с каталогом склада. Каждое изменение — только после вашего «да».**  
ИИ-помощник для [Metrika](https://github.com/krwg/metrika): читает каталог, из обычного чата готовит создание, правки и перемещения — и ничего не пишет, пока вы не подтвердите.

Работает с OpenAI-совместимыми провайдерами, в том числе со своим endpoint. Поставляется одним файлом `.mep`.

[![Release](https://img.shields.io/github/v/release/krwg/chat-agent?style=flat-square&labelColor=2a2a2a&color=ffd83d)](https://github.com/krwg/chat-agent/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/krwg/chat-agent/total?style=flat-square&labelColor=2a2a2a&color=cfcfc4)](https://github.com/krwg/chat-agent/releases)
[![Metrika](https://img.shields.io/badge/host-Metrika%200.6.3%2B-5a5a52?style=flat-square&labelColor=2a2a2a)](https://github.com/krwg/metrika)
[![Format](https://img.shields.io/badge/package-.mep-cfcfc4?style=flat-square&labelColor=2a2a2a)](https://github.com/krwg/metrika/blob/main/docs/plugins-mep.md)

[English](README.md) · [Metrika](https://github.com/krwg/metrika) · [Релизы](https://github.com/krwg/chat-agent/releases)

<!-- Сюда можно добавить скриншот формы чата -->

</div>

## Зачем Chat Agent

Навести порядок в каталоге скучно: переименовать сорок позиций, поправить категории, разнести остатки по ячейкам. Chat Agent даёт описать задачу словами и показывает точный diff до любой записи в БД.

Модель до базы не допускается. Она предлагает — решаете вы.

## Что есть в продукте

- **Чат с контекстом.** Подгрузите каталог и просите создать, изменить, удалить, поправить категории или переместить количество между адресами.
- **Proposal, а не запись.** Каждое изменение — структурированное предложение. Metrika валидирует его, вы смотрите панель **Изменения**, и только подтверждение применяет. Apply никогда не бывает тихим.
- **Много провайдеров.** OpenAI, Claude, Grok, Gemini, DeepSeek, Mistral, OpenRouter, Groq, Together, Fireworks, Perplexity, Cohere, Cursor-compatible, Yandex GPT, GigaChat или любой OpenAI-compatible URL.
- **Выбор модели рядом с «Отправить».** Список с `/models` провайдера, если отдаётся; иначе запасной каталог.
- **Как часть Metrika.** Тема (Авто / Светлая / Тёмная / OLED) и язык (RU / EN) синхронизируются с хостом в обе стороны. Вкладка или отдельное окно: вкладку наружу — открепить, grip окна на полосу вкладок — пристыковать.
- **Удобный чат.** Треды в `localStorage`, индикатор ожидания, пока модель думает, markdown с IDE-подсветкой JSON и блоков `proposal`.
- **Своё подтверждение.** Диалог в стиле Metrika, не системный. Панель Изменения держит последний proposal треда.

---

## Установка

1. Metrika **0.6.3+** ([Releases](https://github.com/krwg/metrika/releases)).
2. Скачайте `chat-agent-*.mep` из [Releases](https://github.com/krwg/chat-agent/releases/latest).
3. В Metrika: **Настройки → Дополнительные обработки → Добавить из файла…**
4. Откройте **Chat-Agent** из **Дополнительные обработки** в сайдбаре. Группа появляется, когда установлена хотя бы одна обработка.
5. В форме: **Настройки** → провайдер, URL, модель, ключ → **Подгрузить каталог** → чат.

### Обновление

При установленной обработке и поле `repository` в `plugin.json`:

1. **Настройки → Дополнительные обработки**
2. **Проверить** сравнивает установленную версию с последним релизом GitHub, где есть asset `.mep`.
3. **Скачать** заменяет обработку в хранилище текущей организации — тем же путём, что ручная установка.

Кнопка **README** открывает этот документ (или `README.md` при английской локали хоста) в плавающем окне markdown Metrika.

## Как это устроено на машине

Chat Agent — внешняя обработка Metrika: один файл, своя HTML-форма, узкий bridge к хосту. После установки лежит в каталоге обработок организации.

- Весь доступ к складу — через `window.mepHost` из plugin preload. У модели нет handle БД и IPC к леджеру.
- Изменения каталога идут по цепочке: `validateProposal` → подтверждение оператора → `applyProposal({ confirmed: true })`.
- Запросы к ИИ — через `mepHost.ai.proxyFetch` (`net.fetch` в main), чтобы CORS не резал провайдеров.
- UI — статический HTML/CSS/JS в `webview` Metrika, где есть только `mepHost`.
- Ключи настроек на хосте ограничены id обработки.
- Proposal парсится из блоков `proposal` / `json` или объекта `{ "items": … }`. Панель Изменения восстанавливает proposal из треда, если смена чата его сбросила.

**Ваши данные и провайдер.** Подгрузка каталога кладёт его в контекст модели — то есть отправляет выбранному провайдеру. Если это важно, укажите локальный OpenAI-compatible endpoint.

### Контракт proposal

| Область | После подтверждения |
|---------|---------------------|
| Товары | create; update (`name`, `sku`, `category`, `description`, `print_name`, `manufacturer`, `origin`, `supplier_sku`, `unit_symbol`); delete |
| Категории | create, rename, delete (если не используются) |
| Склад | move количества между адресами |

**Нельзя:** `sale_price`, `cost_price`, фото, произвольный SQL, тихая запись. Правка количества остатка тоже недоступна — только перемещения между адресами.

Справка хоста: [docs/plugins-mep.md](https://github.com/krwg/metrika/blob/main/docs/plugins-mep.md).

## Известные ограничения

- Нужна Metrika **0.6.3+**. Более старый хост откажет в установке (`minAppVersion`).
- Цены и фото через агента менять нельзя — так задумано.
- Качество зависит от выбранной модели. Перед подтверждением всегда смотрите панель Изменения.
- В этом репозитории только Chat Agent. Другие обработки — отдельные репозитории.

## Сборка из исходников

```bash
node scripts/pack-mep.mjs
```

Результат: `dist/chat-agent-<version>.mep`.

### Состав пакета

`.mep` — ZIP:

```text
plugin.json
ui/index.html
ui/app.js
ui/app.css
ui/tokens.css
…
```

| Поле `plugin.json` | Назначение |
|-------|------|
| `id` | Имя папки `%APPDATA%\metrika\plugins\org-{id}\chat-agent\` |
| `version` | В UI и для проверки обновлений |
| `repository` | GitHub: README и Releases |
| `minAppVersion` | Хост откажется ставить при более старой Metrika |
| `permissions` | `catalog.read`, `catalog.propose`, `net.fetch` |
| `contributes.ui` | HTML-вход; обязателен для `.mep` |
| `contributes.placement` | Группы сайдбара (`catalog`, `system`) |

## Документация

| | |
|--|--|
| [Metrika](https://github.com/krwg/metrika) | Приложение-хост |
| [docs/plugins-mep.md](https://github.com/krwg/metrika/blob/main/docs/plugins-mep.md) | Формат `.mep` и API хоста |
| [Releases](https://github.com/krwg/chat-agent/releases) | Пакеты |

## Лицензия

MIT · [LICENSE](LICENSE) · [krwg](https://github.com/krwg)
