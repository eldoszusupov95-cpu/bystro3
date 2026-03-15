# Быстро 🚀 — Тез тамак жеткирүү

**Vite + React 18 + React Router DOM v6**

---

## 🚀 Vercel'ге Deploy

### Кадам 1 — Локалдык иштетүү (текшерүү)
```bash
cd bystro3
npm install
npm run dev
# → http://localhost:5173 ачылат
```

### Кадам 2 — GitHub'га жүктөңүз
```bash
git init
git add .
git commit -m "Быстро app"
git branch -M main
git remote add origin https://github.com/СИЗИН/bystro3.git
git push -u origin main
```

### Кадам 3 — Vercel
1. https://vercel.com → **New Project**
2. GitHub repo тандаңыз
3. Settings (автоматтык):
   - **Framework**: `Vite` ✅
   - **Build**: `npm run build` ✅
   - **Output**: `dist` ✅
4. **Deploy** → 2 мин → даяр! ✅

---

## ⚠️ МААНИЛҮҮ — Vite структурасы

```
bystro3/
├── index.html        ← ТАМЫРДА (public/ ичинде ЭМЕС!)
├── vite.config.js
├── package.json
├── vercel.json
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── pages/
    ├── components/
    ├── context/
    ├── data/
    └── hooks/
```

---

## ✨ Функциялар

- 🔐 MockAPI авторизация
- 💳 Виза карта (flip анимация, CVV)
- 📱 WhatsApp заказ жөнөтүү
- 🏆 Loyalty баллдар
- ⭐ Рейтинг берүү
- ❤️ Сүйүктүүлөр
- 🌐 КЫР ↔ РУС тил
- 💱 Сом ↔ Рубль
- 🌙 Карангы режим
- 🤖 Claude AI чат
- 67 товар, 12 ресторан

**Демо**: `eldoszusupov95@gmail.com` / `1234567`
