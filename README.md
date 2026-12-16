# TechShop

Інтернет-магазин на React з каталогом товарів, пошуком, фільтрами, сортуванням і пагінацією. Є кошик, обране, реєстрація та вхід через Firebase Authentication (email/пароль або Google), а також оформлення та історія замовлень. Кошик і обране синхронізуються з Firestore між пристроями.

Стек: React 18, TypeScript, Redux Toolkit, React Router, Tailwind CSS, Axios, Firebase (Auth, Firestore), Vite. Дані товарів беруться з [DummyJSON](https://dummyjson.com).

Демо: [mos4of.github.io/react-firebase-shop](https://mos4of.github.io/react-firebase-shop/). Для локального запуску потрібні `npm install`, файл `.env.local` зі змінними `VITE_FIREBASE_*` і `npm run dev`; деплой на GitHub Pages виконується командою `npm run deploy`.
