// Medição de contatos. Preencha os códigos para ligar. Vazio = desligado, e o aviso de cookies nem aparece.
window.MEDIR = { ga4: 'G-FR9LRND0NL', clarity: 'zzowwiwdxv', pixel: '1156917687343007' };
(() => {
  const M = window.MEDIR, CH = 'stork-medicao', ligado = M.ga4 || M.clarity || M.pixel;
  let ativo = false;
  const guarda = v => { try { if (v) localStorage.setItem(CH, v); return localStorage.getItem(CH); } catch { return null; } };
  const script = src => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); };
  const ligar = () => {
    if (ativo) return; ativo = true;
    if (M.ga4) { window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', M.ga4); script('https://www.googletagmanager.com/gtag/js?id=' + M.ga4); }
    if (M.clarity) { window.clarity = window.clarity || function () { (clarity.q = clarity.q || []).push(arguments); }; script('https://www.clarity.ms/tag/' + M.clarity); clarity('consent'); }
    if (M.pixel) { const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); }; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = []; script('https://connect.facebook.net/en_US/fbevents.js'); fbq('set', 'autoConfig', false, M.pixel); fbq('init', M.pixel); fbq('track', 'PageView'); }
  };
  // contato = clique que abre o WhatsApp; perfil = resultado das 3 perguntas; projeto = visita a um projeto
  window.medir = (nome, dados = {}) => {
    if (!ativo) return;
    if (M.ga4) gtag('event', nome === 'contato' ? 'generate_lead' : nome, dados);
    if (M.clarity) clarity('event', nome);
    // o resultado das perguntas depende do faturamento: não vai para a Meta
    if (M.pixel && nome !== 'perfil') nome === 'contato' ? fbq('track', 'Contact', dados) : fbq('trackCustom', nome, dados);
  };
  if (!ligado) return;
  const antes = guarda();
  if (antes === 'sim') return ligar();
  if (antes === 'nao') return;
  const a = document.createElement('div'); a.className = 'aviso'; a.setAttribute('role', 'region'); a.setAttribute('aria-label', 'Aviso de cookies');
  a.innerHTML = '<p>Podemos usar cookies para saber quais páginas e anúncios trazem contato? <a href="/privacidade/">Ver a política</a></p><button class="btn s o" type="button">Recusar</button><button class="btn s" type="button">Aceitar</button>';
  const [nao, sim] = a.querySelectorAll('button');
  nao.onclick = () => { guarda('nao'); a.remove(); };
  sim.onclick = () => { guarda('sim'); a.remove(); ligar(); };
  document.body.append(a);
})();
