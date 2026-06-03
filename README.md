# neo-design-patterns-hw-09

# Design Patterns HW 09

## Template Method

Патерн Template Method реалізований через абстрактний клас `DataExporter`.

Метод `export()` визначає незмінний алгоритм:

1. load()
2. transform()
3. beforeRender()
4. render()
5. afterRender()
6. save()

Конкретні формати експорту реалізовані в:

- CsvExporter
- JsonExporter
- XmlExporter

XmlExporter перевизначає hook-метод `afterRender()`.

## Iterator

Для обходу експортованих файлів реалізовано:

- CsvIterator
- JsonIterator
- XmlIterator

Кожен ітератор реалізує `Iterable<UserData>` та підтримує `for...of`.

## Запуск

Експорт даних:

```bash
npx ts-node ./src/main.ts
```

Обхід файлів через ітератори:

```bash
npx ts-node ./src/main-iterate.ts
```
