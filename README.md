# Quill

AI-генератор писем. Сделал как MVP: лендинг, регистрация, личный кабинет, генерация текста, тарифы и профиль.

Демо: `demo@quill.app` / `demo1234`  
Сайт: https://quill-ai-email.vercel.app

## Как запустить

```bash
cp .env.example .env.local
npm install
npm run dev
```

Дальше http://localhost:3000

Ещё команды:

```bash
npm test
npm run typecheck
npm run lint
npm run build && npm start
```

Через Docker:

```bash
docker compose up --build
```

## Стек

Next.js 16, TypeScript, Tailwind, компоненты в духе shadcn/ui, jose для сессий, Zod для валидации, Vitest, Docker и GitHub Actions.

## Генерация писем

По умолчанию стоит mock, чтобы не тратить деньги на API.

Если нужен OpenAI, в `.env.local`:

```bash
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

Слой модели отдельный: интерфейс `EmailGenerator`, реализации mock и OpenAI, фабрика `createEmailGenerator()`. Страницы и `/api/generate` не знают, кто внутри. Чтобы добавить Anthropic или Gemini, достаточно нового класса и ветки в фабрике.

## Структура

```
src/
  app/          страницы и API
  components/   UI, лендинг, формы
  lib/auth/     логин, сессии, пользователи
  lib/llm/      генерация писем
  proxy.ts      закрывает dashboard и profile
```

Страницы: `/`, `/login`, `/register`, `/dashboard`, `/pricing`, `/pricing/checkout`, `/profile`.

## Почему так сделано

Аккаунты живут в зашифрованных cookie, без отдельной базы. Для демо этого хватает, демо-логин всегда работает. Потом store можно заменить на Supabase, UI трогать не нужно.

На бесплатном плане 5 писем в день. Upgrade ведёт на фейковый checkout (`4242 4242 4242 4242`) и включает Pro. Stripe специально не подключал.

Ошибки ловятся через `error.tsx` / `global-error.tsx` / `not-found.tsx`, плюс сообщения с API. Белого экрана быть не должно.

## Как проверить

1. Открыть сайт с телефона и с ноутбука.
2. Войти демо-аккаунтом.
3. Сгенерировать письмо на английском и на русском.
4. Скопировать тему и текст, глянуть историю черновиков.
5. Зарегистрировать новый аккаунт и потратить бесплатные генерации.
6. Нажать Upgrade и пройти checkout тестовой картой.
