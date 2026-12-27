(() => {
  const NUM = '5542984348332', q = new URLSearchParams(location.search);
  const pago = /paid|cpc|ads/i.test(q.get('utm_medium') || '') || q.has('gclid');
  const vim = pago ? 'vim pelo anúncio' : 'vim pelo site';
  const TEXTO = {
    geral: `Olá, ${vim} e queria falar com a Stork Code.`,
    duvida: `Olá, ${vim} e queria conversar sobre o que a minha empresa precisa.`,
    assessoria: `Olá, ${vim} e queria uma proposta da assessoria de e-commerce.`,
    sistema: `Olá, ${vim} e queria uma proposta de sistema sob medida.`,
    site: `Olá, ${vim} e queria uma proposta de site.`,
    landing: `Olá, ${vim} e queria uma proposta de landing page.`,
    modulo: `Olá, ${vim} e queria uma proposta de módulo para um sistema que já temos.`
  };
  const link = t => `https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
  const medir = (n, d) => window.medir && window.medir(n, d);
  const pronto = a => { a.href = link(TEXTO[a.dataset.zap] || TEXTO.geral); a.target = '_blank'; a.rel = 'noopener'; };
  document.querySelectorAll('[data-zap]').forEach(pronto);
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zap]'), p = e.target.closest('[data-projeto]');
    if (z) medir('contato', { servico: z.dataset.zap, local: z.dataset.local });
    if (p) medir('projeto', { projeto: p.dataset.projeto });
  });
  document.querySelectorAll('.menu').forEach(m => {
    const t = m.closest('.topo'), por = v => { t.classList.toggle('aberto', v); m.setAttribute('aria-expanded', v); };
    m.onclick = () => por(!t.classList.contains('aberto'));
    t.querySelector('nav').onclick = () => por(false);
  });
  const esc = document.getElementById('escolha'), env = document.getElementById('enviar');
  if (esc) { const troca = () => { env.dataset.zap = esc.querySelector(':checked').value; pronto(env); }; esc.onchange = troca; troca(); }
  const f = document.getElementById('perguntas');
  if (f) {
    const r = document.getElementById('resposta');
    f.onchange = () => { r.hidden = true; };
    f.onsubmit = e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f)), pouco = d.venda.startsWith('até'), rever = d.canal === 'um canal só' || !d.bling.includes('Bling') || d.venda.startsWith('mais');
      const tipo = pouco ? 'ainda-nao' : rever ? 'conversar' : 'serve';
      const p = document.createElement('p'), a = document.createElement('a'); a.className = 'btn'; a.dataset.local = 'perfil';
      if (pouco) {
        p.textContent = 'Hoje a assessoria é para lojas que vendem a partir de R$ 60 mil por mês. Se a sua ainda está crescendo, um site ou uma landing page pode ajudar mais agora.';
        a.textContent = 'Ver sites e landing pages'; a.href = document.body.dataset.servicos || '/#servicos';
      } else {
        p.textContent = tipo === 'serve' ? 'A sua loja tem o perfil da vaga. O próximo passo é a conversa de 20 minutos.' : 'Pode fazer sentido, mas vale conversar antes de qualquer proposta. São 20 minutos.';
        a.textContent = 'Solicitar proposta no WhatsApp'; a.dataset.zap = 'assessoria';
        // as respostas só vão na mensagem: ficam fora do endereço do botão, que as ferramentas de medição leem
        const conversa = link(`Olá, ${vim} e queria uma proposta da assessoria de e-commerce. A loja vende ${d.venda} por mês, em ${d.canal}, e os pedidos ${d.bling}.`);
        a.href = `https://wa.me/${NUM}`; a.target = '_blank'; a.rel = 'noopener';
        a.onclick = ev => { ev.preventDefault(); const w = window.open(conversa, '_blank'); if (w) w.opener = null; else location.href = conversa; };
      }
      r.replaceChildren(p, a); r.hidden = false; medir('perfil', { resultado: tipo });
      r.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
  }
})();
