# 🎧 DJ Crate Digger

**Music Library Manager & Set Builder for DJs**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-blue)](https://dj-crate-digger.vercel.app)

A web app for organizing DJ track libraries, building harmonic sets using Camelot Wheel, and exporting ready-to-play tracklists.

## ✨ Features

- 📥 **Import from Traktor Pro** — parse .nml files (Pro 3 & 4) with BPM, Key, Genre, Rating
- 🎚️ **Set Builder** — drag-and-drop tracks into Intro / Build-Up / Peak / Outro zones
- 🎵 **Harmonic Recommendations** — suggests next tracks based on Camelot Wheel compatibility
- 🔍 **Smart Filters** — by BPM, Camelot Key, Genre, Energy, Rating
- 📤 **Export Sets** — TXT, CSV, or copy to clipboard
- 📱 **Mobile-first PWA** — install on phone, swipe gestures, haptic feedback
- 💾 **Offline-ready** — all data stored in localStorage
- 🎨 **Mood-coded Keys** — visual Camelot badges with season/energy mapping

## 🚀 Quick Start

### Онлайн
Открой [dj-crate-digger.vercel.app](https://dj-crate-digger.vercel.app) — ничего устанавливать не нужно.
1. Click **"Load Demo Library"** to try with 30 sample techno tracks
2. Or **"Import NML"** to load your Traktor collection
3. Switch to **Set Builder** tab and drag tracks into zones
4. Use **💡 Recommended Next** for harmonic mixing suggestions
5. **Export** your set as TXT/CSV when ready

## 🛠 Tech Stack

- React + TypeScript + Vite
- Tailwind CSS (dark theme)
- @dnd-kit/core (drag-and-drop)
- Native DOMParser (NML XML parsing)
- localStorage (persistence)
- PWA (installable)

## 📱 Install as App

- **Android/Chrome**: Menu → "Add to Home Screen"
- **iOS/Safari**: Share → "Add to Home Screen"
- **Desktop Chrome**: Install icon in address bar

## 🎯 Camelot Wheel Logic

Compatible keys for smooth transitions:

- Same number (8A → 8A, 8B)
- Relative major/minor (8A ↔ 8B)
- ±1 energy (8A → 7A or 9A)

## 📸 Скриншоты

### Десктоп
![Desktop](docs/desktop.png)

### Мобильный
![Mobile](docs/mobile.png)

### Рекомендации
![Recommendations](docs/recommendations.png)

## 🤖 Как создавался проект

Пример **AI-assisted development**. Код генерировался в связке:
- **Bolt.new** — UI и компоненты
- **Claude** — архитектура, дебаг, парсер NML
- **AGENTS.md** — стандарты (компоненты ≤150 строк, 0 `any`, логика в хуках, не в UI)

**Итог:** ~90 файлов, 0 ошибок типизации, 0 `any`, полный persistence.

## 🧠 Чему научился

1. AI даёт 80% кода — последние 20% (edge cases, UX, баги) самые дорогие
2. Архитектура важнее скорости: AGENTS.md спас от спагетти
3. Тест на реальных данных: демо-треки ≠ живой NML из Traktor (парсер пришлось переписать с `fast-xml-parser` на нативный `DOMParser`)
4. Мобильная адаптация — это переосмысление UX, а не `@media`

## 🚀 Roadmap v2.0

- [ ] Python-бэкенд + librosa (полный аудио-анализ BPM/Key/Energy)
- [ ] Supabase — синхронизация между устройствами

## 🚧 Development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the build
```

## 📄 License

MIT

## 🤝 Contributing

Issues and PRs welcome!
- [ ] Экспорт в Rekordbox XML (для CDJ-флешек)
- [ ] Beatport API — обогащение метаданных
