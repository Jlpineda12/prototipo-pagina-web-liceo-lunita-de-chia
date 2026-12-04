import type { APIRoute } from 'astro';

/**
 * Rastreadores que solo recopilan contenido para entrenar modelos de IA. Se bloquean porque el
 * sitio publica fotos de menores; los buscadores (y los asistentes que citan la fuente al
 * responder, como OAI-SearchBot o PerplexityBot) siguen teniendo acceso.
 */
const AI_TRAINING = ['GPTBot', 'CCBot', 'Google-Extended', 'Applebot-Extended', 'ClaudeBot', 'anthropic-ai', 'Bytespider', 'meta-externalagent', 'Diffbot', 'cohere-training-data-crawler', 'Omgilibot', 'ImagesiftBot'];
export const GET: APIRoute = ({ site }) => {
  const isPrototype = import.meta.env.PUBLIC_PROTOTYPE === 'true' || import.meta.env.BASE_URL !== '/';
  const body = isPrototype
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /search.json\n\n${AI_TRAINING.map((b) => `User-agent: ${b}\nDisallow: /\n`).join('\n')}\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
