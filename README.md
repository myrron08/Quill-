# Quill — AI Email Generator

MVP генератора писем: лендинг, аккаунты, кабинет, mock/OpenAI-слой, pricing и профиль.

**Демо-вход:** `demo@quill.app` / `demo1234`

## Ссылки

- Live: https://quill-ai-email.vercel.app
- Репозиторий: *(публикация на GitHub — после входа в `gh`)*

## Стек

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** и UI-компоненты в стиле shadcn/ui (CVA, утилита `cn`, составные primitives)
- **jose** — подпись сессии и шифрование пользовательского хранилища
- **Zod** — валидация входа и payload генерации
- **Vitest** — unit-тесты auth / LLM / validators
- **Docker** + **GitHub Actions CI**

## Как запустить

```bash
cp .env.example .env.local
# AUTH_SECRET можно оставить любым длинным секретом
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Полезные команды:

```bash
npm test
npm run typecheck
npm run lint
npm run build && npm start
```

Docker:

```bash
docker compose up --build
```

## Переключение mock → реальная модель

По умолчанию `LLM_PROVIDER=mock`.

Чтобы включить OpenAI:

```bash
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

Архитектура: интерфейс `EmailGenerator` → `MockEmailGenerator` / `OpenAIEmailGenerator` → фабрика `createEmailGenerator()`. UI и API-роут `/api/generate` не знают, какая модель отвечает.

Новый провайдер (Anthropic, Gemini) = один класс + ветка в фабрике.

## Структура

```
src/
  app/                 # страницы, error boundaries, API routes
  components/          # UI, лендинг, формы
  lib/auth/            # пароли, сессии, cookie-store
  lib/llm/             # провайдеры генерации
  proxy.ts             # защита /dashboard и /profile
```

Ключевые экраны: `/` лендинг, `/login`, `/register`, `/dashboard`, `/pricing`, `/pricing/checkout`, `/profile`.

## Решения

- **Auth без внешней БД.** Для MVP аккаунты живут в зашифрованной httpOnly-cookie, сессия — JWT. Демо-аккаунт всегда доступен. Модуль `lib/auth` можно заменить на Supabase/Auth.js, не трогая UI.
- **Mock-first LLM.** Задание явно разрешает mock; важнее точка замены провайдера, чем платный ключ в репозитории.
- **Premium без Stripe.** Реалистичный checkout (`4242…`) повышает план до Pro и снимает дневной лимит Free (5 писем).
- **Ошибки.** `error.tsx`, `global-error.tsx`, `not-found.tsx` и JSON-ошибки API — без белых экранов.
- **Cookie-store — компромисс под Vercel.** Serverless filesystem эфемерен, а внешняя БД не требовалась заданием. Для продакшена следующий шаг — Postgres/Supabase.

## Тестовый сценарий

1. Открыть лендинг на телефоне и десктопе.
2. Войти как `demo@quill.app` / `demo1234`.
3. Сгенерировать письмо на английском и на русском.
4. Скопировать subject/body, открыть историю черновиков.
5. Зарегистрировать новый аккаунт → 5 бесплатных генераций.
6. Upgrade → checkout `4242 4242 4242 4242` → план Pro.
