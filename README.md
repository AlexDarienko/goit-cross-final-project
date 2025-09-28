# HabitFlow — Final

Покращена версія застосунку звичок із:

- **Розширенням функціональності**: екран Explore з REST API (JSONPlaceholder).
- **Керуванням станом**: Context API (theme) + Redux Toolkit (habits, explore).
- **Покращеним UX/UI**: плавні переходи (SlideFromRightIOS), адаптація таббару під тему, акуратні картки.
- **Анімаціями**: Reanimated (розгортання картки) + LayoutAnimation (додавання/видалення).

## Запуск

```bash
rm -rf node_modules package-lock.json yarn.lock pnpm-lock.yaml
npm install
npx expo start -c
# "a" для Android емулятора або "w" для Web
```

## Структура

- `src/navigation` — Drawer → Tabs → Stack
- `src/state` — Context (theme), Redux slices (habits, explore)
- `src/screens` — Home, HabitDetails, AddHabit, Statistics, Explore, Profile
- `src/components` — UI та composite-компоненти

## Презентація

`docs/presentation.pdf` — короткий огляд змін, рішення, структура.
