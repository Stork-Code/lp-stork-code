// Monta o site em dist/. Uso: node montar.mjs   (sem dependências)
import { readFileSync as ler, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
const CONDICOES = false; // true quando prazo, pagamento e garantia da assessoria estiverem aprovados
const MODULO = false; // true quando o serviço "Módulo para o seu sistema" estiver aprovado
const SITE = 'https://www.storkcode.com.br';
const parte = n => ler(new URL(`partes/${n}.html`, import.meta.url), 'utf8');
// o navegador guarda js e css por 4 horas: o ?v muda junto com o arquivo
const v = a => `${a}?v=${createHash('sha256').update(ler(new URL(`publico${a}`, import.meta.url))).digest('hex').slice(0, 8)}`;
const paginas = [
  { arq: 'inicio', rota: '/', alvo: '#contato', zap: 'geral', titulo: 'Stork Code: sites, sistemas e assessoria de e-commerce', desc: 'Fábrica de software do Paraná. Sites, landing pages, sistemas sob medida e assessoria para lojas que vendem pela internet. Fale direto com quem faz.' },
  { arq: 'assessoria', rota: '/assessoria-de-ecommerce/', alvo: '#perfil', zap: 'assessoria', titulo: 'Assessoria de e-commerce | Stork Code', desc: 'Pedidos, estoque, preços, anúncios e site da sua loja acompanhados toda semana. Para lojas que vendem de R$ 60 mil a R$ 200 mil por mês. São 3 vagas.' },
  { arq: 'privacidade', rota: '/privacidade/', alvo: '/#contato', zap: 'geral', titulo: 'Política de privacidade | Stork Code', desc: 'O que a Stork Code faz com os dados enviados pelo site, pelos anúncios e pelo WhatsApp.' },
  { arq: '404', rota: '/404.html', alvo: '/#contato', zap: 'geral', titulo: 'Página não encontrada | Stork Code', desc: '', fora: true }
];
const corta = (h, m) => h.replace(new RegExp(`<!--${m}-->[\\s\\S]*?<!--/${m}-->`, 'g'), '');
const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Stork Code', url: SITE, logo: SITE + '/stork-logo.png', description: 'Fábrica de software do Paraná: sites, landing pages, sistemas sob medida e assessoria de e-commerce.', address: { '@type': 'PostalAddress', addressRegion: 'PR', addressCountry: 'BR' }, contactPoint: { '@type': 'ContactPoint', telephone: '+55-42-98434-8332', contactType: 'sales', availableLanguage: 'Portuguese' }, sameAs: ['https://www.instagram.com/stork_code/'] };
rmSync('dist', { recursive: true, force: true }); cpSync('publico', 'dist', { recursive: true });
for (const p of paginas) {
  let c = parte0(p.arq); if (!MODULO) c = corta(c, 'modulo'); if (!CONDICOES) c = corta(c, 'condicoes');
  const cab = p.fora ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${p.rota}">
<meta name="description" content="${p.desc}">
<meta property="og:title" content="${p.titulo}"><meta property="og:description" content="${p.desc}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Stork Code"><meta property="og:url" content="${SITE}${p.rota}"><meta property="og:image" content="${SITE}/compartilhar.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(org)}</script>`;
  const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.titulo}</title>
${cab}
<link rel="icon" type="image/png" href="/icone_web.png"><link rel="apple-touch-icon" href="/icone_web.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="${v('/css/site.css')}"></head>
<body>
${parte('cabecalho').replace('{{alvo}}', p.alvo)}<main id="conteudo">
${c}</main>
${parte('rodape').replace('{{zap}}', p.zap)}<script src="${v('/js/medir.js')}"></script><script src="${v('/js/site.js')}"></script>
</body></html>
`;
  const fim = p.rota.endsWith('/') ? `dist${p.rota}index.html` : `dist${p.rota}`;
  mkdirSync(fim.slice(0, fim.lastIndexOf('/')), { recursive: true }); writeFileSync(fim, html);
}
function parte0(n) { return ler(new URL(`paginas/${n}.html`, import.meta.url), 'utf8'); }
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paginas.filter(p => !p.fora).map(p => `<url><loc>${SITE}${p.rota}</loc></url>`).join('')}</urlset>\n`);
console.log('pronto: dist/');
