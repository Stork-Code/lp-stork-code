import { useState, useEffect } from 'react';
import { Menu, X, Code, Shield, Layers, Server, CheckCircle, Database, Cpu, Users, Zap, Terminal, Globe, ChevronRight, ChevronDown, Instagram, ExternalLink, MapPin, Phone, Quote, Search, Rocket, RefreshCw, Send, FileText, KeyRound } from 'lucide-react';

import logoImg from '@assets/stork-logo.png';

import desconfieImg from '@assets/portfolio/desconfie.jpg';
import achoupesadoImg from '@assets/portfolio/achoupesado.jpg';
import cidadedoslagosImg from '@assets/portfolio/cidadedoslagos.jpg';
import achounegocioImg from '@assets/portfolio/achounegocio.jpg';
import bratoImg from '@assets/portfolio/brato.jpg';
import midiacriativaImg from '@assets/portfolio/midiacriativa.jpg';
import gtConceptImg from '@assets/portfolio/gt-concept.jpg';
import beproficientImg from '@assets/portfolio/beproficient.jpg';
import traktorfestImg from '@assets/portfolio/traktorfest.jpg';

const WHATSAPP_ORCAMENTO = 'https://wa.me/5542988284772?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20meu%20projeto';
const WHATSAPP_CONTATO = 'https://wa.me/5542988284772?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20solu%C3%A7%C3%B5es%20da%20Stork%20Code';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const projects = [
  {
    img: desconfieImg,
    name: 'Desconfie',
    tag: 'Plataforma SaaS · Cibersegurança',
    url: 'https://www.desconfie.com/',
    desc: 'Plataforma de simulação de phishing com IA que treina equipes com campanhas reais e relatórios de vulnerabilidade.',
  },
  {
    img: achoupesadoImg,
    name: 'Achou Pesado',
    tag: 'Plataforma · Máquinas pesadas',
    url: 'https://achoupesado.com.br/',
    desc: 'Plataforma nacional de compra e aluguel de máquinas pesadas, com área do lojista, busca inteligente e suporte dedicado.',
  },
  {
    img: cidadedoslagosImg,
    name: 'Cidade dos Lagos Imóveis',
    tag: 'Site institucional · Imobiliário',
    url: 'https://imobiliariacidadedoslagos.com.br/',
    desc: 'Portal imobiliário completo com busca avançada de imóveis, favoritos, comparador e contato direto com corretores.',
  },
  {
    img: achounegocioImg,
    name: 'Achou Negócio',
    tag: 'Plataforma · Assistente virtual',
    url: 'https://achounegocio.com.br/',
    desc: 'Assistente virtual que conecta quem procura um veículo às garagens da região, com retorno direto no WhatsApp.',
  },
  {
    img: bratoImg,
    name: 'Brato Construtora',
    tag: 'Site institucional · Construção',
    url: 'https://bratoconstrutora.com/',
    desc: 'Site institucional com blog, vitrine de obras e área de compliance para construtora de infraestrutura pesada.',
  },
  {
    img: midiacriativaImg,
    name: 'Mídia Criativa',
    tag: 'Site institucional · Marketing',
    url: 'https://midiacriativaaction.com.br/',
    desc: 'Site de agência de marketing com identidade visual marcante, foco em conversão e integração com WhatsApp.',
  },
  {
    img: gtConceptImg,
    name: 'GT Concept',
    tag: 'Site · Estética automotiva',
    url: 'https://gt-concept.pages.dev/',
    desc: 'Site premium de estética automotiva com vitrine de pacotes, serviços adicionais e agendamento online.',
  },
  {
    img: beproficientImg,
    name: 'Be Proficient',
    tag: 'Landing page · Ensino',
    url: 'https://beproficient.com.br/',
    desc: 'Landing page de alta conversão para preparatório de TOEFL, IELTS e Duolingo English Test, com prova social e diagnóstico.',
  },
  {
    img: traktorfestImg,
    name: 'Traktor Fest',
    tag: 'Site · Evento',
    url: 'https://traktorfest.com.br/',
    desc: 'Site oficial do evento em Guarapuava, PR, com programação, informações ao público e canal para expositores.',
  },
];

const companyValues = [
  { title: "Qualidade inegociável", text: "Se não for sólido e escalável, não é Stork Code. Nada de código apressado ou improvisado.", icon: CheckCircle },
  { title: "Responsabilidade", text: "Compromisso com prazo e entrega vem antes do conforto. Sempre.", icon: Shield },
  { title: "Autonomia real", text: "Código, documentação e dados pertencem a você. Sem bloqueios, sem reféns digitais.", icon: Layers },
  { title: "Propósito técnico", text: "Construímos o que precisa existir para o negócio. Nada “porque dá pra fazer”.", icon: Cpu },
  { title: "Humanidade", text: "Empatia, comunicação clara e respeito. Pessoas não são recursos.", icon: Users },
  { title: "Comunidade", text: "Crescemos fortalecendo o ecossistema e elevando o padrão técnico do mercado.", icon: Database },
];

// Posições dos 6 nós na órbita (ângulos de -90° a 210°, raio 46%)
const valuePositions = [
  { left: '50%', top: '4%' },
  { left: '89.8%', top: '27%' },
  { left: '89.8%', top: '73%' },
  { left: '50%', top: '96%' },
  { left: '10.2%', top: '73%' },
  { left: '10.2%', top: '27%' },
];

const StorkCodeLP = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeValue, setActiveValue] = useState(0);
  const [valuesPaused, setValuesPaused] = useState(false);

  useEffect(() => {
    if (valuesPaused) return;
    const timer = setInterval(() => {
      setActiveValue((v) => (v + 1) % companyValues.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [valuesPaused]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Logo Component replacement for "Padrão.png"
  const Logo = () => (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="cursor-pointer hover:opacity-80 transition-opacity">
      <img src={logoImg} alt="Stork Code" width="460" height="157" decoding="async" className="h-12 w-auto object-contain" />
    </button>
  );

  // Componente de Fundo Abstrato (Tech Lines)
  const TechBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-graphite" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <circle cx="10%" cy="20%" r="2" className="fill-gold animate-pulse" />
        <circle cx="90%" cy="60%" r="2" className="fill-gold animate-pulse delay-700" />
        <circle cx="50%" cy="90%" r="2" className="fill-gold animate-pulse delay-300" />
      </svg>
    </div>
  );

  return (
    <div className="font-sans antialiased text-deepBlue bg-white w-full overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-deepBlue/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['Solução', 'Serviços', 'Projetos', 'Processo', 'Valores'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="text-white font-body text-sm hover:text-gold transition-colors"
              >
                {item}
              </button>
            ))}
            <button onClick={() => scrollToSection('contato')} className="btn-primary rounded text-sm uppercase tracking-wide">
              Fale conosco
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-deepBlue border-t border-gray-800 p-6 flex flex-col space-y-4 shadow-xl">
             {['Solução', 'Serviços', 'Projetos', 'Processo', 'Valores'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="text-white font-body text-lg text-left"
              >
                {item}
              </button>
            ))}
            <button onClick={() => scrollToSection('contato')} className="btn-primary w-full rounded text-center">Fale conosco</button>
          </div>
        )}
      </nav>
      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center bg-deepBlue pt-20 overflow-hidden">
        <TechBackground />
        {/* Abstract Glow */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-navy rounded-full blur-[128px] opacity-40"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold rounded-full blur-[100px] opacity-10"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
              <span className="text-gold text-xs font-bold font-heading uppercase tracking-widest">Software House · Guarapuava, PR</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight">
              Tecnologia que vira <span className="text-gold">patrimônio.</span>
            </h1>

            <p className="text-lg md:text-xl text-graphite font-body leading-relaxed max-w-lg">
              Sistemas, plataformas e sites sob medida, com arquitetura sólida, documentação completa e código que pertence a você. Sem dependência de fornecedor.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 pt-[10px]">
              <button onClick={() => scrollToSection('contato')} className="btn-primary rounded shadow-lg text-center">
                Solicitar orçamento
              </button>
              <button onClick={() => scrollToSection('projetos')} className="btn-secondary rounded text-center">
                Ver projetos
              </button>
            </div>

            {/* Trust Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 pt-8 border-t border-white/10 max-w-lg">
              {[
                { value: '9+', label: 'Projetos no ar' },
                { value: '8', label: 'Segmentos atendidos' },
                { value: '100%', label: 'Do código é seu' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-heading font-bold text-gold">{stat.value}</p>
                  <p className="text-[11px] md:text-xs text-graphite font-body uppercase tracking-wide mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Scroll Indicator - Mobile optimized */}
            <div className="flex flex-col items-center md:items-start gap-2 pt-4 md:hidden">
              <p className="text-graphite/70 text-sm font-body">Role para saber mais</p>
              <ChevronDown
                className="text-gold w-8 h-8 animate-bounce"
                strokeWidth={2.5}
              />
            </div>
          </div>

          {/* Abstract Hero Visual */}
          <div className="relative hidden md:block h-[500px]">
             {/* Creating a CSS-only tech visualization */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-80 h-80">
                  <div className="absolute inset-0 border border-graphite/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                  <div className="absolute inset-4 border border-gold/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                  <div className="absolute inset-8 border border-navy/40 rounded-full animate-[spin_20s_linear_infinite]"></div>

                  {/* Central Hub */}
                  <div className="absolute inset-0 m-auto w-40 h-40 bg-navy/20 backdrop-blur-md rounded-lg rotate-45 border border-gold/30 flex items-center justify-center shadow-[0_0_30px_rgba(32,76,162,0.5)]">
                    <Code className="text-gold w-16 h-16 -rotate-45" />
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 bg-deepBlue p-2 rounded-lg border border-graphite shadow-xl">
                     <Database className="text-graphite w-6 h-6" />
                  </div>
                   <div className="absolute bottom-0 right-0 translate-y-6 bg-deepBlue p-2 rounded-lg border border-gold shadow-xl">
                     <Shield className="text-gold w-6 h-6" />
                  </div>
                   <div className="absolute bottom-0 left-0 translate-y-6 bg-deepBlue p-2 rounded-lg border border-graphite shadow-xl">
                     <Layers className="text-graphite w-6 h-6" />
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>
      {/* SECTION 2: IDENTIFICAÇÃO COM A DOR (White Theme) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* Visual: projetos reais no ar (janelas sobrepostas) */}
            <div className="relative order-2 md:order-1">
              <div className="relative aspect-square">
                {/* Glow de fundo */}
                <div className="absolute inset-4 bg-gradient-to-br from-navy/10 via-transparent to-gold/15 rounded-3xl blur-sm"></div>

                {[
                  { img: cidadedoslagosImg, url: 'imobiliariacidadedoslagos.com.br', alt: 'Portal Cidade dos Lagos Imóveis no ar', pos: 'top-0 left-0 w-[72%] rotate-[-2.5deg] z-10' },
                  { img: bratoImg, url: 'bratoconstrutora.com', alt: 'Site Brato Construtora no ar', pos: 'top-[26%] right-0 w-[68%] rotate-[2deg] z-20' },
                  { img: desconfieImg, url: 'desconfie.com', alt: 'Plataforma Desconfie no ar', pos: 'bottom-[4%] left-[4%] w-[74%] rotate-[-1deg] z-30' },
                ].map((shot) => (
                  <div
                    key={shot.url}
                    className={`absolute ${shot.pos} rounded-lg overflow-hidden bg-white border border-gray-200 shadow-[0_18px_45px_rgba(10,22,40,0.22)] hover:rotate-0 hover:scale-[1.03] hover:z-40 transition-transform duration-300`}
                  >
                    {/* Barra de navegador */}
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 border-b border-gray-200">
                      <span className="w-2 h-2 rounded-full bg-[#FF5F57]"></span>
                      <span className="w-2 h-2 rounded-full bg-[#FEBC2E]"></span>
                      <span className="w-2 h-2 rounded-full bg-[#28C840]"></span>
                      <span className="ml-2 flex-1 truncate text-[10px] text-gray-500 font-body bg-white rounded px-2 py-0.5">{shot.url}</span>
                    </div>
                    <img src={shot.img} alt={shot.alt} loading="lazy" decoding="async" width="800" height="500" className="w-full aspect-[16/10] object-cover object-top" />
                  </div>
                ))}

                {/* Selo flutuante → Projetos */}
                <button
                  onClick={() => scrollToSection('projetos')}
                  className="absolute -bottom-4 right-0 z-40 bg-deepBlue text-left rounded-xl px-6 py-4 border border-gold/40 shadow-[0_12px_35px_rgba(10,22,40,0.45)] hover:-translate-y-1 hover:border-gold transition-all duration-300 cursor-pointer"
                >
                  <p className="text-gold font-heading font-bold text-2xl leading-none">9+</p>
                  <p className="text-white text-xs font-body mt-1.5">projetos no ar</p>
                  <p className="text-gold text-[11px] font-semibold mt-1 inline-flex items-center gap-1">
                    Ver todos <ChevronRight size={12} />
                  </p>
                </button>
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-deepBlue leading-tight">
                Você sente que está <span className="text-navy decoration-gold underline decoration-4 underline-offset-4">preso à empresa</span> que desenvolveu o seu sistema?
              </h2>

              <div className="space-y-4 font-body text-gray-600 text-lg">
                <p className="flex items-start gap-3">
                  <span className="text-navy mt-1"><ChevronRight size={20}/></span>
                  Cada melhoria vira um orçamento novo e caro.
                </p>
                <p className="flex items-start gap-3">
                   <span className="text-navy mt-1"><ChevronRight size={20}/></span>
                  Ajustes simples levam semanas para sair do papel.
                </p>
                <p className="flex items-start gap-3">
                   <span className="text-navy mt-1"><ChevronRight size={20}/></span>
                  O código não é seu: quem controla o crescimento é o fornecedor.
                </p>
                <p className="text-xl font-bold text-deepBlue pt-4 border-l-4 border-gold pl-4">
                  E quando o negócio escala, o sistema não acompanha.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* SECTION 3: A RESPOSTA (Solution) */}
      <section id="solucao" className="py-24 bg-deepBlue relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-deepBlue to-[#0f2038]"></div>
        <div className="absolute top-0 right-0 w-full h-full opacity-5" style={{backgroundImage: 'radial-gradient(#A1BCD3 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-8">
          <div className="inline-block p-3 rounded-full bg-navy/30 backdrop-blur border border-navy mb-4">
            <CheckCircle className="text-gold w-8 h-8" />
          </div>

          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            Nós criamos tecnologia que <span className="text-gold">pertence ao seu negócio.</span>
          </h2>

          <div className="text-graphite font-body text-lg md:text-xl leading-relaxed space-y-6">
            <p>
              Na Stork Code, cada solução é construída como um <strong className="text-white">ativo da sua empresa</strong>.
            </p>
            <p>
              Desenvolvemos sistemas, plataformas e sites. O que construímos, entregamos por completo. Você evolui com quem quiser, quando quiser.
            </p>
            <p className="text-2xl text-white font-bold pt-6">
              A tecnologia deixa de ser um obstáculo e passa a ser um <span className="text-gold">patrimônio estratégico.</span>
            </p>
          </div>

          {/* O que você recebe na entrega */}
          <div className="pt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {[
              { icon: Code, title: 'Código-fonte', text: '100% seu, limpo e versionado' },
              { icon: FileText, title: 'Documentação', text: 'Completa, clara e atualizada' },
              { icon: Server, title: 'Infraestrutura', text: 'Profissional e monitorada' },
              { icon: KeyRound, title: 'Autonomia', text: 'Você no controle da evolução' },
            ].map((item) => (
              <div key={item.title} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-gold/50 hover:bg-white/[0.08] transition-colors duration-300">
                <item.icon className="w-6 h-6 text-gold mb-3" />
                <p className="text-white font-heading font-bold text-sm md:text-base">{item.title}</p>
                <p className="text-graphite font-body text-xs md:text-sm mt-1 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-graphite mt-8 uppercase tracking-widest">Entrega total. Sem letras miúdas.</p>
        </div>
      </section>
      {/* SECTION 4: SERVIÇOS */}
      <section id="servicos" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-16 space-y-4">
             <span className="text-navy font-bold tracking-wider uppercase text-sm">O que fazemos</span>
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-deepBlue">Soluções para cada etapa do seu negócio</h2>
             <p className="text-gray-600 font-body text-lg max-w-2xl mx-auto">
               Do site institucional ao sistema completo: construímos a base digital para o seu negócio crescer.
             </p>
           </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Terminal,
                  title: 'Softwares Sob Medida',
                  desc: 'Sistemas e plataformas construídos do zero para o seu processo.',
                  items: ['Painéis e áreas logadas', 'Integrações e automações', 'Arquitetura escalável'],
                },
                {
                  icon: Globe,
                  title: 'Sites Profissionais',
                  desc: 'Presença digital rápida, segura e de alta performance.',
                  items: ['Design com autoridade', 'Performance e SEO', 'Fácil de evoluir'],
                },
                {
                  icon: Zap,
                  title: 'Landing Pages',
                  desc: 'Páginas focadas em transformar visitantes em clientes.',
                  items: ['Copy orientada a conversão', 'Carregamento instantâneo', 'Prontas para mídia paga'],
                },
                {
                  icon: Server,
                  title: 'Infra & Deploy',
                  desc: 'Seu projeto no ar, estável e seguro, sem dor de cabeça.',
                  items: ['Deploy automatizado', 'Monitoramento contínuo', 'Sustentação e backups'],
                },
              ].map((service) => (
                <div key={service.title} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-b-4 border-transparent hover:border-gold group flex flex-col">
                  <div className="w-14 h-14 bg-deepBlue rounded-lg flex items-center justify-center mb-6 group-hover:bg-gold transition-colors">
                    <service.icon className="text-gold group-hover:text-deepBlue w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-deepBlue mb-3">{service.title}</h3>
                  <p className="text-gray-600 font-body text-sm leading-relaxed">{service.desc}</p>
                  <ul className="mt-5 pt-5 border-t border-gray-100 space-y-2.5 flex-1">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600 font-body">
                        <CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
           </div>
        </div>
      </section>
      {/* SECTION 5: PROJETOS (Portfólio) */}
      <section id="projetos" className="py-24 bg-deepBlue relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-deepBlue via-[#0d1c33] to-deepBlue"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{backgroundImage: 'radial-gradient(#A1BCD3 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <span className="text-gold font-bold tracking-wider uppercase text-sm">Portfólio</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
              Projetos no ar, <span className="text-gold">gerando resultado.</span>
            </h2>
            <p className="text-graphite font-body text-lg max-w-2xl mx-auto">
              Sistemas, plataformas e sites entregues em produção, todos com código documentado e autonomia total para o cliente. Clique e visite.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-gold/60 hover:bg-white/[0.08] hover:-translate-y-1.5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.4)] transition-all duration-300 flex flex-col"
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 px-4 py-3 bg-white/5 border-b border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]"></span>
                  <span className="ml-3 flex-1 truncate text-[11px] text-graphite/80 font-body bg-deepBlue/60 rounded px-3 py-1">
                    {p.url.replace('https://', '').replace(/\/$/, '')}
                  </span>
                </div>

                {/* Screenshot */}
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={p.img}
                    alt={`Projeto ${p.name} desenvolvido pela Stork Code`}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deepBlue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Info */}
                <div className="p-6 space-y-3 flex-1 flex flex-col">
                  <span className="text-gold text-[11px] font-bold font-heading uppercase tracking-widest">{p.tag}</span>
                  <h3 className="text-xl font-bold font-heading text-white">{p.name}</h3>
                  <p className="text-graphite text-sm font-body leading-relaxed flex-1">{p.desc}</p>
                  <span className="inline-flex items-center gap-2 text-gold text-sm font-semibold pt-1 group-hover:gap-3 transition-all">
                    Visitar projeto <ExternalLink size={15} />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-14">
            <p className="text-white font-heading text-xl md:text-2xl font-bold mb-6">Quer ver o seu projeto nesta lista?</p>
            <button onClick={() => scrollToSection('contato')} className="btn-primary rounded shadow-lg">
              Começar meu projeto
            </button>
          </div>
        </div>
      </section>
      {/* CTA 2: ORÇAMENTO */}
      <section className="py-20 bg-gradient-to-br from-gold via-[#ffe066] to-gold relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{backgroundImage: 'radial-gradient(#0A1628 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full blur-[80px] opacity-20"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <div className="space-y-8 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-deepBlue leading-tight">
              Transforme sua ideia em tecnologia real
            </h2>

            <p className="text-lg md:text-xl text-deepBlue/80 font-body">
              Nosso time analisa a sua necessidade e monta uma proposta personalizada para o seu projeto.
            </p>

            {/* Mini passos */}
            <div className="grid sm:grid-cols-3 gap-3 text-left">
              {[
                { n: '1', t: 'Você conta a ideia' },
                { n: '2', t: 'Desenhamos a solução' },
                { n: '3', t: 'Proposta em até 24h' },
              ].map((s) => (
                <div key={s.n} className="flex items-center gap-3 bg-deepBlue/10 border border-deepBlue/15 rounded-lg px-4 py-3">
                  <span className="w-7 h-7 shrink-0 rounded-full bg-deepBlue text-gold font-heading font-bold text-sm flex items-center justify-center">{s.n}</span>
                  <span className="text-deepBlue font-body text-sm font-semibold">{s.t}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center lg:items-start gap-4">
              <a
                href={WHATSAPP_ORCAMENTO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-deepBlue text-white font-bold font-heading px-10 py-5 rounded-lg text-lg shadow-[0_6px_25px_rgba(10,22,40,0.3)] hover:shadow-[0_8px_35px_rgba(10,22,40,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <WhatsAppIcon className="w-6 h-6 fill-[#25D366]" />
                Quero meu orçamento
              </a>
              <span className="flex items-center gap-2 text-deepBlue/70 text-sm font-body">
                <CheckCircle className="w-4 h-4 text-deepBlue" />
                Sem compromisso e sem custo pela proposta
              </span>
            </div>
          </div>

          {/* Mock de conversa */}
          <a href={WHATSAPP_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="block max-w-md w-full mx-auto group">
            <div className="bg-white rounded-2xl shadow-[0_25px_70px_rgba(10,22,40,0.3)] overflow-hidden group-hover:-translate-y-1.5 transition-transform duration-300">
              {/* Header do chat */}
              <div className="bg-deepBlue px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shrink-0">
                  <Code className="w-5 h-5 text-deepBlue" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-heading font-bold text-sm">Stork Code</p>
                  <p className="text-[11px] text-[#25D366] font-body flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse"></span>
                    online agora
                  </p>
                </div>
                <WhatsAppIcon className="w-6 h-6 fill-[#25D366] shrink-0" />
              </div>

              {/* Mensagens */}
              <div className="p-5 space-y-3 bg-[#efeae2]">
                <div className="bg-white rounded-xl rounded-tl-sm px-4 py-3 text-sm text-gray-700 max-w-[85%] shadow-sm font-body">
                  Olá! 👋 Me conta: o que você precisa construir?
                </div>
                <div className="bg-[#d9fdd3] rounded-xl rounded-tr-sm px-4 py-3 text-sm text-gray-800 max-w-[85%] ml-auto shadow-sm font-body">
                  Preciso de um sistema sob medida para a minha empresa.
                </div>
                <div className="bg-white rounded-xl rounded-tl-sm px-4 py-3 text-sm text-gray-700 max-w-[85%] shadow-sm font-body">
                  Perfeito! Vou preparar uma proposta com escopo e investimento para você.
                </div>
              </div>

              {/* Campo de mensagem */}
              <div className="px-5 py-4 bg-white border-t border-gray-100 flex items-center gap-3">
                <span className="flex-1 text-sm text-gray-400 bg-gray-100 rounded-full px-4 py-2.5 font-body">Comece sua mensagem...</span>
                <span className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Send className="w-4 h-4 text-white" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* SECTION 6: PROCESSO */}
      <section id="processo" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
             <span className="text-navy font-bold tracking-wider uppercase text-sm">Processo</span>
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-deepBlue">
               Como entregamos tecnologia de alto nível
             </h2>
             <p className="text-gray-600 font-body text-lg max-w-2xl mx-auto">
               Um método claro, do diagnóstico à sustentação. Sem etapas puladas, sem surpresas no caminho.
             </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {[
              { step: "01", title: "Diagnóstico", desc: "Imersão no negócio e nos objetivos", icon: Search },
              { step: "02", title: "Arquitetura", desc: "Desenho técnico da solução", icon: Layers },
              { step: "03", title: "Dev", desc: "Código limpo e documentado", icon: Code },
              { step: "04", title: "Testes", desc: "Validação rigorosa de qualidade", icon: CheckCircle },
              { step: "05", title: "Deploy", desc: "Publicação profissional", icon: Rocket },
              { step: "06", title: "Sustentação", desc: "Suporte e evolução contínua", icon: RefreshCw }
            ].map((item) => (
              <div key={item.step} className="relative group bg-gray-50 border border-gray-100 rounded-xl p-6 overflow-hidden hover:border-gold/60 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                {/* Número fantasma */}
                <span className="absolute -top-3 -right-1 text-[72px] leading-none font-heading font-bold text-deepBlue/[0.05] group-hover:text-gold/20 transition-colors duration-300 select-none pointer-events-none">
                  {item.step}
                </span>

                <div className="w-12 h-12 bg-deepBlue rounded-lg flex items-center justify-center mb-5 group-hover:bg-gold transition-colors relative z-10">
                  <item.icon className="text-gold group-hover:text-deepBlue w-6 h-6 transition-colors" />
                </div>

                <p className="text-[11px] font-bold text-navy/60 uppercase tracking-widest mb-1 relative z-10">Passo {item.step}</p>
                <h4 className="text-lg font-bold font-heading text-deepBlue relative z-10">{item.title}</h4>
                <p className="text-sm text-gray-500 font-body mt-2 leading-relaxed relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* SECTION 7: VALORES */}
      <section id="valores" className="py-24 bg-deepBlue relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{backgroundImage: 'radial-gradient(#A1BCD3 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <div className="text-center mb-16 space-y-4">
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">Nossos valores</h2>
             <p className="text-graphite font-body text-lg max-w-xl mx-auto">
               Seis princípios que guiam cada projeto que entregamos.
             </p>
           </div>

           <div className="flex flex-col items-center">
             {/* Diagrama circular de valores */}
             <div
               className="relative w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] md:w-[560px] md:h-[560px] mt-4"
               onMouseEnter={() => setValuesPaused(true)}
               onMouseLeave={() => setValuesPaused(false)}
             >
               {/* Anéis decorativos */}
               <div className="absolute inset-0 rounded-full border border-navy/40"></div>
               <div className="absolute inset-[8%] rounded-full border border-dashed border-navy/70 animate-[spin_60s_linear_infinite]"></div>
               <div className="absolute inset-[19%] rounded-full border border-gold/10"></div>

               {/* Nós da órbita */}
               {companyValues.map((val, idx) => (
                 <button
                   key={val.title}
                   type="button"
                   aria-label={val.title}
                   style={valuePositions[idx]}
                   onClick={() => setActiveValue(idx)}
                   onMouseEnter={() => setActiveValue(idx)}
                   className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2 group cursor-pointer"
                 >
                   <span
                     className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center border transition-all duration-300 ${
                       activeValue === idx
                         ? 'bg-gold border-gold text-deepBlue scale-110 shadow-[0_0_25px_rgba(255,202,36,0.45)]'
                         : 'bg-deepBlue border-navy text-gold group-hover:border-gold/60'
                     }`}
                   >
                     <val.icon className="w-5 h-5 md:w-7 md:h-7" />
                   </span>
                   <span
                     className={`hidden md:block text-[11px] font-heading font-bold uppercase tracking-wide max-w-[110px] leading-tight text-center transition-colors duration-300 ${
                       activeValue === idx ? 'text-gold' : 'text-graphite/70'
                     }`}
                   >
                     {val.title}
                   </span>
                 </button>
               ))}

               {/* Centro: valor ativo (tablet/desktop) */}
               <div className="absolute inset-[25%] rounded-full bg-navy/20 backdrop-blur-sm border border-navy/50 hidden sm:flex items-center justify-center text-center px-8 md:px-12">
                 <div key={activeValue} className="animate-[fade-in_0.35s_ease] space-y-3">
                   {(() => { const ActiveIcon = companyValues[activeValue].icon; return <ActiveIcon className="w-6 h-6 md:w-8 md:h-8 text-gold mx-auto" />; })()}
                   <h3 className="text-white font-heading font-bold text-base md:text-xl leading-tight">
                     {companyValues[activeValue].title}
                   </h3>
                   <p className="text-graphite font-body text-xs md:text-sm leading-relaxed">
                     {companyValues[activeValue].text}
                   </p>
                 </div>
               </div>
             </div>

             {/* Detalhe do valor ativo (mobile) */}
             <div key={`mobile-${activeValue}`} className="sm:hidden mt-10 w-full max-w-sm bg-navy/20 border border-navy/50 rounded-xl p-6 text-center animate-[fade-in_0.35s_ease]">
               <h3 className="text-white font-heading font-bold text-lg mb-2">{companyValues[activeValue].title}</h3>
               <p className="text-graphite font-body text-sm leading-relaxed">{companyValues[activeValue].text}</p>
             </div>

             {/* Indicadores */}
             <div className="flex gap-2.5 mt-10">
               {companyValues.map((val, idx) => (
                 <button
                   key={idx}
                   type="button"
                   aria-label={`Ver valor: ${val.title}`}
                   onClick={() => setActiveValue(idx)}
                   className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                     activeValue === idx ? 'w-8 bg-gold' : 'w-2 bg-navy hover:bg-navy/70'
                   }`}
                 ></button>
               ))}
             </div>
           </div>
        </div>
      </section>

      {/* SECTION 8: FUNDADOR */}
      <section className="py-24 bg-gradient-to-br from-navy via-[#16305e] to-deepBlue relative overflow-hidden">
        {/* Glows decorativos */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-gold/10 rounded-full blur-[110px]"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-deepBlue/70 rounded-full blur-[120px]"></div>

        <div className="max-w-3xl mx-auto px-6 text-center space-y-6 relative z-10">
          <Quote className="w-10 h-10 text-gold mx-auto rotate-180" />
          <blockquote className="text-xl md:text-2xl font-heading font-medium text-white leading-relaxed">
            “A Stork Code nasce de um propósito simples: transformar tecnologia em patrimônio, e não em dependência. Quando entregamos, entregamos tudo. Código, infraestrutura, documentação e autonomia. A tecnologia continua sendo sua. Sempre.”
          </blockquote>
          <div className="pt-2">
            <p className="font-heading font-bold text-white">Rafael Sedor</p>
            <p className="text-sm text-graphite font-body">Fundador da Stork Code</p>
          </div>
        </div>
      </section>

      {/* SECTION: CTA FINAL */}
      <section id="contato" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative bg-deepBlue rounded-3xl px-8 py-16 md:px-16 md:py-20 text-center overflow-hidden">
            {/* Decoração */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{backgroundImage: 'radial-gradient(#A1BCD3 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-gold rounded-full blur-[110px] opacity-15"></div>
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-navy rounded-full blur-[110px] opacity-40"></div>

            <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
                Pronto para construir tecnologia que fortalece o futuro do seu negócio?
              </h2>

              <p className="text-lg text-graphite font-body">
                Conte sua ideia para o nosso time e receba um retorno com os próximos passos.
              </p>

              <div className="pt-4">
                <a
                  href={WHATSAPP_CONTATO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary rounded-lg text-lg px-12 py-5 shadow-[0_10px_40px_rgba(255,202,36,0.3)] inline-flex items-center gap-3"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-deepBlue" />
                  Vamos conversar
                </a>
              </div>

              <p className="text-sm text-graphite/80 font-body">
                Você fala direto com quem desenvolve.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* FOOTER */}
      <footer className="bg-deepBlue pt-16 pb-24 border-t border-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 pb-12">
            {/* Brand */}
            <div className="space-y-4">
              <Logo />
              <p className="text-graphite font-body text-sm leading-relaxed max-w-xs">
                Tecnologia que vira patrimônio. Software house em Guarapuava, PR, atendendo empresas de todo o Brasil.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-white font-heading font-bold mb-4 uppercase text-sm tracking-wider">Navegação</h4>
              <div className="flex flex-col space-y-3">
                {[
                  { label: 'Solução', id: 'solucao' },
                  { label: 'Serviços', id: 'servicos' },
                  { label: 'Projetos', id: 'projetos' },
                  { label: 'Processo', id: 'processo' },
                  { label: 'Valores', id: 'valores' },
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-gold transition-colors text-sm font-body text-left w-fit"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-heading font-bold mb-4 uppercase text-sm tracking-wider">Contato</h4>
              <div className="flex flex-col space-y-3 text-sm font-body">
                <a href={WHATSAPP_CONTATO} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors inline-flex items-center gap-2">
                  <Phone size={16} className="text-gold" /> (42) 98828-4772
                </a>
                <a href="https://www.instagram.com/stork_code/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors inline-flex items-center gap-2">
                  <Instagram size={16} className="text-gold" /> @stork_code
                </a>
                <span className="text-gray-400 inline-flex items-center gap-2">
                  <MapPin size={16} className="text-gold" /> Guarapuava, PR
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-navy/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm font-body">
            <span>© {new Date().getFullYear()} Stork Code. Todos os direitos reservados.</span>
            <span>CNPJ 58.653.818/0001-93</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StorkCodeLP;
