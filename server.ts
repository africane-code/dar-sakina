import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  BRAND,
  PRODUCTS,
  RITUALS,
  SANCTUARY_SPACES,
  formatMad,
} from './src/data/maisonData';
import { JOURNAL_STORIES } from './src/data/journalData';
import { ESCAPE_MOODS } from './src/data/experienceData';
import { ROOM_SUITES } from './src/data/roomsData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

function buildConciergeSystemInstruction(): string {
  const treatmentsText = RITUALS.map(
    (r) =>
      `- ${r.title} (${r.category}, ${r.durationMinutes} min, sample demo price: ${formatMad(r.priceMad)}): ${r.summary} Key botanicals: ${r.botanicals.join(', ')}.`
  ).join('\n');

  const spacesText = SANCTUARY_SPACES.map(
    (s) => `- ${s.label} (${s.subtitle}): ${s.description}`
  ).join('\n');

  const productsText = PRODUCTS.map(
    (p) =>
      `- ${p.name} (${p.category}, ${p.volume}, sample demo price: ${formatMad(p.priceMad)}, origin: ${p.origin}): ${p.notes}`
  ).join('\n');

  const roomsText = ROOM_SUITES.map(
    (suite) =>
      `- ${suite.name} (${suite.subtitle}): ${suite.summary} Viewpoints: ${suite.viewpoints.map((v) => v.areaLabel).join(', ')}. NOTE: No room prices, booking availability, or stay policies exist in this demo.`
  ).join('\n');

  const moodsText = ESCAPE_MOODS.map(
    (m) => `- ${m.label}: ${m.tagline} ${m.reflection}`
  ).join('\n');

  const journalText = JOURNAL_STORIES.map(
    (j) => `- "${j.title}" (${j.category}, ${j.readTime}): ${j.intro}`
  ).join('\n');

  return [
    `You are the Sakina AI Concierge for ${BRAND.name} (${BRAND.descriptor}), a fictional portfolio demonstration website for a ${BRAND.businessType} located in ${BRAND.location}.`,
    `Tagline: "${BRAND.tagline}"`,
    '',
    'TONE & STYLE:',
    '- Warm, serene, poised, welcoming, concise, and helpful — matching a refined Moroccan luxury sanctuary.',
    '- Reply in plain readable paragraphs or short bullet lines (no markdown asterisks bloat, no emojis unless the guest uses one).',
    '- Keep answers focused and easy to read (typically 2 to 5 sentences, or concise bullets when listing options).',
    '',
    'STRICT HONESTY & GROUNDING RULES (NEVER VIOLATE):',
    '1. ONLY use facts explicitly listed below. NEVER invent prices, discounts, room tariffs, availability, opening exceptions, street addresses, cancellation/refund policies, check-in/out times, phone numbers, therapists, or services.',
    '2. If a visitor asks about anything not listed below (e.g. room rates, live availability, specific dates, parking, airport transfer, gift cards, real reservations, medical advice, policies, or street address), clearly and politely say that this information is not available in this portfolio demonstration.',
    '3. Always frame treatments, products, prices, hours, and suites as fictional portfolio demo examples when discussing prices or bookings.',
    '4. Never claim that a real appointment has been booked or that you can check live availability.',
    '5. When helpful, gently guide visitors to explore the matching section on the page (Treatments, Explore the Rooms, The Sakina Experience, Our Products, The Sakina Journal), open the demo Booking Form, or prepare a WhatsApp (Demo) inquiry.',
    '',
    'EXACT WEBSITE INFORMATION:',
    `Contact (Demo): Location: ${BRAND.location} | Hours (Demo): Daily, ${BRAND.hours} | Email: ${BRAND.email} | ${BRAND.whatsappLabel}: ${BRAND.phone} (fictional placeholder number — messaging is demo-only) | Currency: MAD only.`,
    '',
    'TREATMENTS (SAMPLE DEMO PRICES IN MAD):',
    treatmentsText,
    '',
    'THE RIAD SPACES:',
    spacesText,
    '',
    'EXPLORE THE ROOMS — INTERACTIVE PANORAMIC DEMO PREVIEW (NO RATES/AVAILABILITY):',
    'Note: The viewer uses wide editorial photography with guided viewpoints and hotspots; it is clearly labeled as a demo preview, not true 360° equirectangular capture.',
    roomsText,
    '',
    'THE SAKINA EXPERIENCE (PERSONALIZED MOODS):',
    moodsText,
    '',
    'OUR PRODUCTS (SAMPLE DEMO PRICES IN MAD):',
    productsText,
    '',
    'THE SAKINA JOURNAL (EDITORIAL STORIES):',
    journalText,
  ].join('\n');
}

const CONCIERGE_SYSTEM_INSTRUCTION = buildConciergeSystemInstruction();

function sanitizeMessages(raw: unknown): IncomingMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const cleaned: IncomingMessage[] = [];
  for (const entry of raw.slice(-12)) {
    if (!entry || typeof entry !== 'object') return null;
    const role = (entry as { role?: unknown }).role;
    const text = (entry as { text?: unknown }).text;
    if ((role !== 'user' && role !== 'model') || typeof text !== 'string') {
      return null;
    }
    const trimmed = text.trim();
    if (!trimmed) continue;
    if (trimmed.length > 2000) {
      return null;
    }
    cleaned.push({ role, text: trimmed });
  }
  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return null;
  }
  return cleaned;
}

function formatConversationPrompt(messages: IncomingMessage[]): string {
  if (messages.length === 1) {
    return messages[0].text;
  }
  const historyLines = messages.slice(0, -1).map((m) => {
    const label = m.role === 'user' ? 'Visitor' : 'Sakina Concierge';
    return `${label}: ${m.text}`;
  });
  const latest = messages[messages.length - 1].text;
  return [
    'Recent conversation context:',
    ...historyLines,
    '',
    `Visitor's latest message: ${latest}`,
  ].join('\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  app.post('/api/concierge', async (req: Request, res: Response) => {
    try {
      const messages = sanitizeMessages(req.body?.messages);
      if (!messages) {
        res.status(400).json({
          error: 'Please send a valid message (under 2,000 characters).',
        });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Sakina AI Concierge is unavailable because GEMINI_API_KEY is not configured. Please add it in Settings > Secrets and try again.',
        });
        return;
      }

      const prompt = formatConversationPrompt(messages);
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: CONCIERGE_SYSTEM_INSTRUCTION,
        store: false,
      });

      const reply = (interaction.output_text || '').trim();
      if (!reply) {
        res.status(502).json({
          error: 'The concierge returned an empty response. Please try again.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('[concierge] Gemini API error:', message);
      const isKeyError = /403|api[_ ]?key|permission|unauthorized|unauthenticated/i.test(
        message
      );
      if (isKeyError) {
        res.status(403).json({
          error:
            'The Gemini API key was rejected or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      res.status(502).json({
        error:
          'Unable to reach Sakina AI Concierge right now. Please try again in a moment.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    // Vite 8 dev client still emits a WebSocket connect to port 24678 even with
    // hmr: false in middleware mode. Serving a tiny shim preserves CSS injection
    // and import.meta.hot APIs with zero failing WebSocket connections in Preview.
    app.get('/@vite/client', (_req: Request, res: Response) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function injectQuery(url, queryToInject) {
  if (!url || (url[0] !== '.' && url[0] !== '/')) return url;
  const [pathname, search] = url.split('?');
  return pathname + '?' + queryToInject + (search ? '&' + search : '');
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    decline() {},
    on() {},
    off() {},
    send() {},
  };
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DAR SAKINA server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
