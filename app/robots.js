import { SITE } from '../lib/seo';

// Abierto a buscadores y a los rastreadores de IA (ChatGPT, Claude, Perplexity, Gemini...):
// queremos que puedan leer la web y citarnos.
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'CCBot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      ...AI_BOTS.map((ua) => ({ userAgent: ua, allow: '/', disallow: ['/api/'] })),
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
