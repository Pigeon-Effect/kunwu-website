/**
 * The only code that runs on a server: everything else is static files (dist/).
 *   /            sends visitors to /zh/ if their browser speaks Chinese, otherwise to /en/ (www → the bare domain)
 *   /api/signup  the short sign-up form on /apply: one email to the school's mailbox, nothing is stored
 * Settings (sender, limit): wrangler.jsonc; the mailbox: the secret MAIL_TO in the Cloudflare dashboard.
 */
import { stays } from '../src/config/booking';
import { isLang, lengthLabel, type Lang } from '../src/i18n/labels';

interface Address {
  email: string;
  name: string;
}
export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** the mailbox sign-ups go to: a secret, set in the Cloudflare dashboard only; without it nothing is sent */
  MAIL_TO?: string;
  MAIL_FROM: string;
  /** missing in preview builds of a branch: the form then answers with an error instead of writing to the school */
  MAIL?: {
    send(mail: { to: string; from: Address; replyTo: Address; subject: string; text: string }): Promise<unknown>;
  };
  SIGNUP_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const MAX_BODY = 20_000;
const EMAIL = /^[^\s@<>"(),;:\\[\]]+@[^\s@<>"(),;:\\[\]]+\.[^\s@<>"(),;:\\[\]]{2,}$/;

/** One line of text: no line breaks or control characters, at most `max` characters */
const line = (value: unknown, max: number): string =>
  typeof value === 'string'
    ? value
        .replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ')
        .trim()
        .slice(0, max)
    : '';

type Result = 'sent' | 'invalid' | 'error';
const STATUS: Record<Result, number> = { sent: 200, invalid: 400, error: 502 };

const signUp = async (request: Request, env: Env): Promise<Response> => {
  const url = new URL(request.url);
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return new Response('Forbidden', { status: 403 });
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) return new Response('Too large', { status: 413 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return new Response('Bad request', { status: 400 });
  }
  const given = form.get('lang');
  const lang: Lang = isLang(given) ? given : 'en';

  // with JavaScript the page shows the answer itself; without, the browser goes back to it (#signup-sent …)
  const answer = (result: Result): Response =>
    request.headers.get('Accept')?.includes('application/json')
      ? Response.json({ result }, { status: STATUS[result] })
      : new Response(null, { status: 303, headers: { Location: `/${lang}/apply/#signup-${result}` } });

  // a field no person sees: whatever fills it in is a robot, and is told that all went well
  if (form.get('website')) return answer('sent');

  const name = line(form.get('name'), 100);
  const email = line(form.get('email'), 200);
  const arrival = line(form.get('arrival'), 10);
  const stay = stays.find((s) => s.id === form.get('stay'));
  const rawMessage = form.get('message');
  const message = typeof rawMessage === 'string' ? rawMessage.trim().slice(0, 4000) : '';
  if (!name || !EMAIL.test(email) || (arrival && !/^\d{4}-\d{2}-\d{2}$/.test(arrival))) return answer('invalid');

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (env.SIGNUP_LIMIT && !(await env.SIGNUP_LIMIT.limit({ key: ip })).success) return answer('error');

  // the school reads Chinese, its students mostly English: every label in both
  const text = [
    `姓名 / Name: ${name}`,
    `邮箱 / Email: ${email}`,
    `预计到校 / Arrival: ${arrival || '未定 / open'}`,
    `学习时长 / Length of stay: ${stay ? `${lengthLabel('zh', stay.length)} / ${lengthLabel('en', stay.length)}` : '未定 / open'}`,
    `网页语言 / Language of the page: ${lang === 'zh' ? '中文' : 'English'}`,
    '',
    '留言 / Message:',
    message || '–',
    '',
    '--',
    '直接回复此邮件即可联系对方。',
    'Reply to this email to answer this person directly.',
  ].join('\n');

  try {
    if (!env.MAIL) throw new Error('no MAIL binding');
    if (!env.MAIL_TO) throw new Error('the secret MAIL_TO is not set');
    await env.MAIL.send({
      to: env.MAIL_TO,
      from: { email: env.MAIL_FROM, name: 'Kunwu Kung Fu Website' },
      replyTo: { email, name },
      subject: `网站报名 / Sign-up: ${name}`,
      text,
    });
  } catch (err) {
    // the reason only, never what the person wrote
    const { code, message: reason } = err as { code?: string; message?: string };
    console.error('sign-up not sent', code ?? reason ?? '');
    return answer('error');
  }
  return answer('sent');
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/signup') return signUp(request, env);
    if (url.pathname === '/') {
      const zh = /(^|[\s,])zh\b/i.test(request.headers.get('Accept-Language') ?? '');
      const origin = url.origin.replace('://www.', '://');
      return new Response(null, {
        status: 302,
        headers: { Location: `${origin}/${zh ? 'zh' : 'en'}/`, Vary: 'Accept-Language', 'Cache-Control': 'no-store' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
