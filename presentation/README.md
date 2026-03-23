# Презентация проекта MoneyFlow

В папке лежит исходник презентации в формате **Marp** (Markdown). Из него можно получить **PowerPoint (.pptx)** или PDF.

## Файлы

- **slides.md** — слайды с фрагментами кода и описанием архитектуры.
- **Текст_доклада_MoneyFlow.html** — текст доклада к презентации (по слайдам). Как получить Word (.docx): откройте файл в **Microsoft Word** (Файл → Открыть → выберите этот .html), затем «Сохранить как» → «Документ Word (.docx)».

## Как получить PowerPoint (.pptx)

### Вариант 1: Marp CLI (рекомендуется)

```bash
# Установка Marp CLI (один раз)
npm install -g @marp-team/marp-cli

# Из корня проекта
cd presentation
marp slides.md --pptx -o MoneyFlow-presentation.pptx
```

Файл `MoneyFlow-presentation.pptx` можно открыть в Microsoft PowerPoint или LibreOffice.

### Вариант 2: Marp for VS Code

1. Установите расширение **Marp for VS Code**.
2. Откройте `slides.md`.
3. Используйте команду **Marp: Export Slide Deck** и выберите **PPTX**.

### Вариант 3: Ручное копирование в PowerPoint

Откройте `slides.md` в редакторе: каждый блок между `---` — один слайд. Заголовки и код можно копировать в слайды PowerPoint вручную.

## Содержание презентации

1. Титульный слайд  
2. О проекте  
3. Стек  
4. Структура проекта  
5. Архитектура: Store (Pinia), фрагмент кода  
6. Роутинг  
7. Модуль «Путешествия»: идея  
8. Travel Store: state и planTrip  
9. Сервисный слой: routeApi для любых городов  
10. UI: слоты AppCard  
11. Provide/Inject и практики  
12. PWA и итоги  
13. Финальный слайд  
