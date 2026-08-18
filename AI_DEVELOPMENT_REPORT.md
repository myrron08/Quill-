# AI Development Report

Проект собран как AI-first MVP: агент в Cursor писал код, проверял Next.js 16 docs в `node_modules/next/dist/docs/`, прогонял тесты и готовил деплой.

## Инструменты и модели

- **Cursor** — основная среда разработки (Agent mode).
- **Модель ассистента:** Cursor Auto / Composer — планирование, каркас, UI, auth, LLM-слой, тесты, Docker/CI, README.
- **create-next-app@16** — стартовый шаблон App Router + Tailwind v4.
- **Документация Next.js 16** из пакета (`proxy.ts` вместо `middleware.ts`, async `cookies()`, `error.tsx` с `retry`).
- Живой LLM в продукте **не вызывался**: генерация писем идёт через `MockEmailGenerator`, с точкой замены на OpenAI.

## Как строился процесс

1. Разобрать бриф на обязательные экраны и «плюсы» (Docker, CI, тесты, архитектура, UI).
2. Выбрать стек, который деплоится на Vercel без платных ключей.
3. Сначала контракты: `EmailGenerator`, Zod-схемы, cookie-auth.
4. Затем UI: лендинг → auth → dashboard → pricing/profile.
5. Защита маршрутов через Next.js 16 `proxy.ts`.
6. Тесты на hashing, mock-генератор, фабрику провайдеров и валидацию.
7. Обвязка: Dockerfile, GitHub Actions, отчёт, публикация.

Решения принимались в пользу **рабочего демо для ревьюера**: демо-аккаунт, mock-LLM, checkout без Stripe, двуязычный mock (EN/RU).

## Важные промпты (16)

Ниже — промпты, которыми фактически направлялась работа (сжатые формулировки; в чате они звучали как бриф + уточнения).

1. «Собери MVP AI Email Generator по ТЗ: лендинг, auth, dashboard, mock LLM со сменой провайдера, pricing, profile, errors, responsive, deploy.»
2. «Используй Next.js App Router, TypeScript, Tailwind и компоненты в духе shadcn/ui. Не делай generic purple AI-лендинг.»
3. «Сверься с docs Next.js 16: middleware переименован в proxy, cookies() async, error boundary использует retry.»
4. «Auth: регистрация, вход, выход. Без Supabase. Пусть работает на Vercel. Демо-аккаунт обязателен.»
5. «Сессии — signed JWT в httpOnly cookie. Пароли — PBKDF2 через Web Crypto.»
6. «Спроектируй `EmailGenerator` так, чтобы mock и OpenAI подменялись одной переменной `LLM_PROVIDER`.»
7. «Mock должен учитывать topic, tone, length и писать по-русски, если тема на русском.»
8. «Dashboard: тема, тон, длина, Generate, результат. Добавь copy, history, optional recipient/context.»
9. «Pricing с кнопкой Upgrade и красивым mock-checkout, без реальной интеграции Stripe.»
10. «Free: 5 писем в день. Pro: без лимита. Ошибку лимита показывай в UI, не белым экраном.»
11. «Сделай editorial UI: бумага, sage, copper, Instrument Serif + Geist, анимации fade/float.»
12. «Покрой password, mock generator, factory и zod-схемы Vitest-тестами.»
13. «Добавь Dockerfile (standalone), docker-compose и GitHub Actions: typecheck, lint, test, build.»
14. «Напиши README по-русски: запуск, стек, структура, решения, сценарий проверки.»
15. «Собери AI Development Report: инструменты, процесс, 10–20 промптов, что улучшить при большем сроке.»
16. «Задеплой и дай публичный GitHub + живой URL. Проверь, что демо-логин работает.»

## Что улучшил бы при большем сроке

- Postgres/Supabase вместо cookie-store, чтобы аккаунты жили между браузерами.
- Настоящий Stripe Checkout + Customer Portal.
- E2E (Playwright) на login → generate → upgrade.
- Сохранение черновиков на сервере, шаблоны и «переписать короче».
- Streaming ответа модели и выбор провайдера в UI для админа.
- i18n интерфейса (сейчас UI на английском, письма — EN/RU).
- Наблюдаемость: Sentry, логи провайдера, rate limit по IP.
- Тонкая настройка голоса («пиши как я») по примерам писем пользователя.
