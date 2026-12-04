# Портфолио Yehor Ladur

Одностраничное портфолио в тёмной палитре Rosé Pine. Испанский текст и английские переводы в атрибутах `data-en` находятся в `index.html`. Переключатель ES / EN работает через `language.js`. Ссылку на английскую версию можно отправить с параметром `?lang=en`. Кадры фонового ASCII-куба рассчитывает `background.js`.

## Демонстрации проектов

- **AlwaysDO.** Две команды взяты из раздела Usage репозитория `v1.0.0`. Вывод записан после запуска этих команд в папке с пустым списком задач. [Команды запуска](https://github.com/Joshimore/AlwaysDO_app/blob/v1.0.0/README.md#usage) · [Релиз](https://github.com/Joshimore/AlwaysDO_app/releases/tag/v1.0.0)
- **CAD UI.** Скриншот `cad-ui-home-en.jpg` показывает главную страницу с демонстрационными данными, а `cad-ui-search-en.jpg` — результат поиска `inventory` по вымышленным Markdown-документам. Оба файла лежат рядом с HTML-файлом. Оригинал снимка поиска хранится в `F:/_Work/Unreal_projects/tmp/cad-ui-search-en.jpg`. [Репозиторий](https://github.com/Joshimore/cad-ui)

## Настройки анимации

Размер (`font`) и прозрачность (`opacity`) куба меняются в `.ascii-art` в `styles.css`. В `background.js` значение `CYCLE_MS` задаёт длительность полного цикла в миллисекундах, а `FRAME_COUNT` — число кадров за цикл.

## Публикация на GitHub Pages

1. Создай публичный репозиторий `joshimore.github.io`, чтобы сайт открывался по адресу `https://joshimore.github.io/`. Если назовёшь репозиторий `portfolio`, адрес будет `https://joshimore.github.io/portfolio/`.
2. Загрузи содержимое этой папки в корень ветки `main`. Файлы `index.html` и `.nojekyll` должны лежать в корне репозитория.
3. В настройках репозитория открой **Settings → Pages**. В поле **Source** выбери **Deploy from a branch**, затем ветку `main` и папку `/(root)`. Нажми **Save**.
4. Когда GitHub завершит публикацию, открой **Visit site** в разделе **Settings → Pages**.

[Документация GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
