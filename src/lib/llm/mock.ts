import { sleep } from "@/lib/utils";
import type { GenerateInput, GeneratedEmail, Length, Tone } from "@/lib/types";
import type { EmailGenerator } from "@/lib/llm/types";

function isRussian(text: string) {
  return /[а-яё]/i.test(text);
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function greeting(tone: Tone, recipient: string | undefined, ru: boolean) {
  const name = recipient?.trim();
  if (ru) {
    if (name) return `Здравствуйте, ${name}!`;
    if (tone === "friendly") return "Привет!";
    if (tone === "formal") return "Добрый день!";
    return "Здравствуйте!";
  }
  if (name) {
    if (tone === "formal") return `Dear ${name},`;
    if (tone === "friendly") return `Hi ${name},`;
    return `Hello ${name},`;
  }
  if (tone === "formal") return "Dear colleague,";
  if (tone === "friendly") return "Hi there,";
  return "Hello,";
}

function signoff(tone: Tone, ru: boolean) {
  if (ru) {
    if (tone === "formal") return "С уважением,\nAlex Rivera";
    if (tone === "friendly") return "Тепло,\nAlex";
    return "С наилучшими пожеланиями,\nAlex Rivera";
  }
  if (tone === "formal") return "Yours sincerely,\nAlex Rivera";
  if (tone === "friendly") return "Warmly,\nAlex";
  if (tone === "concise") return "Best,\nAlex";
  return "Best regards,\nAlex Rivera";
}

function subjectFor(topic: string, tone: Tone, ru: boolean) {
  const clean = capitalize(topic.replace(/[.!?]+$/, "").trim());
  if (ru) {
    const map: Record<Tone, string> = {
      professional: `По поводу: ${clean}`,
      friendly: `${clean} — коротко и по делу`,
      formal: `Официальное обращение: ${clean}`,
      persuasive: `Предложение: ${clean}`,
      concise: clean,
    };
    return map[tone];
  }
  const map: Record<Tone, string> = {
    professional: `Following up: ${clean}`,
    friendly: `Quick note on ${clean}`,
    formal: `Regarding ${clean}`,
    persuasive: `A proposal on ${clean}`,
    concise: clean,
  };
  return map[tone];
}

function paragraphs(input: GenerateInput, ru: boolean): string[] {
  const topic = input.topic.trim();
  const extra = input.extra?.trim();
  const tone = input.tone;

  if (ru) {
    const open: Record<Tone, string> = {
      professional: `Пишу по теме «${topic}». Хочу кратко обозначить контекст и следующий шаг, чтобы нам было проще согласовать детали.`,
      friendly: `Думала о «${topic}» и решила сразу написать — кажется, здесь можно быстро договориться и сдвинуть задачу с места.`,
      formal: `Обращаюсь к вам по вопросу «${topic}». Ниже изложены ключевые обстоятельства и предлагаемый порядок действий.`,
      persuasive: `По теме «${topic}» есть понятная возможность: если действуем сейчас, получим результат быстрее и с меньшими затратами внимания.`,
      concise: `Коротко по «${topic}»: фиксирую суть, ожидание и следующий шаг.`,
    };
    const middle =
      extra ??
      "Я собрала главное без лишней воды: цель, ограничение по срокам и то, что нужно от вас, чтобы продолжить. Если какой-то пункт стоит уточнить — лучше сделать это сразу, чем править всё позже.";
    const close: Record<Length, string> = {
      short: "Если удобно, ответьте одним сообщением: согласны ли вы с предложенным шагом?",
      medium:
        "Предлагаю согласовать следующий шаг до конца недели. Если текущая формулировка не подходит, напишите, что изменить — я быстро пришлю уточнённую версию.",
      long: "Готова адаптировать тон, объём и акценты под вашу аудиторию. Могу прислать короткий и развёрнутый варианты, а также чек-лист для внутреннего согласования. Напишите, какой формат удобнее, и я продолжу в этом же ключе.",
    };
    const blocks = [open[tone], middle, close[input.length]];
    if (input.length === "short") return [open[tone], close.short];
    if (input.length === "long") {
      return [
        open[tone],
        middle,
        "Отдельно отмечу риски бездействия: теряется контекст, растёт число уточняющих писем, и решение начинает выглядеть сложнее, чем есть. Один ясный апдейт сейчас экономит несколько раундов переписки.",
        close.long,
      ];
    }
    return blocks;
  }

  const open: Record<Tone, string> = {
    professional: `I'm writing about ${topic}. I wanted to share a clear snapshot of where things stand and the next decision we need.`,
    friendly: `I've been thinking about ${topic} and figured a short note would be more useful than another meeting.`,
    formal: `I am writing to you regarding ${topic}. Please find below the relevant context and a proposed course of action.`,
    persuasive: `${capitalize(topic)} is one of those moments where a small, timely note can unlock a much better outcome.`,
    concise: `Quick update on ${topic}: here is the point, the ask, and the next step.`,
  };
  const middle =
    extra ||
    "The goal is to keep this easy to reply to. I've cut the noise and left only what matters: the outcome we want, any timing constraints, and what I need from you to keep moving.";
  const close: Record<Length, string> = {
    short: "Could you reply with a yes, a no, or a better option?",
    medium:
      "If this framing works, I can take the next step this week. If not, tell me what to adjust and I'll send a revised version.",
    long: "I can also prepare a shorter version for a busy inbox, a more detailed brief for stakeholders, or a checklist you can forward internally. Tell me which format helps most and I'll follow through in the same voice.",
  };

  if (input.length === "short") return [open[tone], close.short];
  if (input.length === "long") {
    return [
      open[tone],
      middle,
      "Leaving this unanswered tends to create extra back-and-forth. A single clear reply now usually saves several later emails and keeps the thread easy to scan.",
      close.long,
    ];
  }
  return [open[tone], middle, close.medium];
}

export class MockEmailGenerator implements EmailGenerator {
  readonly provider = "mock";

  async generate(input: GenerateInput): Promise<GeneratedEmail> {
    await sleep(700 + Math.floor(Math.random() * 500));
    const ru = isRussian(`${input.topic} ${input.extra ?? ""} ${input.recipient ?? ""}`);
    const body = [greeting(input.tone, input.recipient, ru), "", ...paragraphs(input, ru).flatMap((p) => [p, ""]), signoff(input.tone, ru)].join("\n").replace(/\n{3,}/g, "\n\n");

    return {
      subject: subjectFor(input.topic, input.tone, ru),
      body: body.trim(),
      provider: this.provider,
    };
  }
}
