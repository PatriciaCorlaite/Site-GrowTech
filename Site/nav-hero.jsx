/* GrowTech — componentes React (parte 1: NAV + HERO + MARQUEE + STATS) */

const { useState, useEffect, useRef } = React;

/* ============ Hooks utilitários ============ */

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function AnimatedCounter({ to, suffix = "", prefix = "", duration = 1600, decimals = 0 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const start = performance.now();
            const tick = (now) => {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              setValue(to * eased);
              if (t < 1) requestAnimationFrame(tick);else
              setValue(to);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  const formatted =
  decimals > 0 ?
  value.toFixed(decimals).replace(".", ",") :
  Math.floor(value).toLocaleString("pt-BR");
  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>);

}

/* ============ NAV ============ */

function Nav() {
  const scrolled = useScrolled(40);
  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="nav-inner">
        <a className="nav-brand" href="#top">
          <img src="logo.png" alt="GrowTech" />
        </a>
        <nav className="nav-links">
          <a className="nav-link" href="#funcionalidades">Funcionalidades</a>
          <a className="nav-link" href="#como-funciona">Como funciona</a>
          <a className="nav-link" href="#precos">Preços</a>
          <a className="nav-link" href="#depoimentos">Depoimentos</a>
        </nav>
        <div className="nav-actions">
          <a className="btn-outline-dark" href="#entrar">Entrar</a>
          <a className="btn-solid" href="#precos">Teste grátis</a>
          <button className="nav-burger" aria-label="Abrir menu">
            <svg width="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>);

}

/* ============ HERO ============ */

function Hero() {
  return (
    <section className="hero" id="top" data-screen-label="Hero">
      <div className="hero-grid-bg" aria-hidden="true"></div>
      <div className="hero-blob b1" aria-hidden="true"></div>
      <div className="hero-blob b2" aria-hidden="true"></div>
      <div className="hero-blob b3" aria-hidden="true"></div>

      <div className="wrap">
        <div className="hero-inner">
          <span className="hero-badge reveal">
            <span className="pulse-ring"></span>
            <span>
              <strong style={{ fontWeight: 600 }}>Novo:</strong> Buscar com IA Google + Instagram
            </span>
          </span>

          <h1 className="hero-title reveal delay-1">
            Automação inteligente<br />
            para gerar <span className="gradient-text">oportunidades reais.</span>
          </h1>

          <p className="hero-sub reveal delay-2">
            IA aplicada à busca de oportunidades comerciais. Receba pedidos pelo WhatsApp e feche o melhor preço — sem planilha, sem chamada perdida.
          </p>

          <div className="hero-ctas reveal delay-3">
            <a className="btn-primary-hero" href="#precos">
              Começar grátis por 14 dias →
            </a>
            <a className="btn-secondary-hero" href="#dashboard">
              Ver demonstração
            </a>
          </div>

          <div className="hero-social reveal delay-4">
            <div className="avatar-stack" aria-hidden="true">
              <span className="ava a1">CM</span>
              <span className="ava a2">RA</span>
              <span className="ava a3">PS</span>
              <span className="ava a4">JF</span>
              <span className="ava a5">MS</span>
            </div>
            <div className="hero-social-text">
              <strong>120+ intermediadores</strong> já usam o GrowTech ·{" "}
              <span className="hero-rating">4.9/5 ★</span>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

/* ============ MARQUEE ============ */

function Marquee() {
  const items = [
  "WhatsApp Automático",
  "Busca Google Maps",
  "Scraping Instagram",
  "IA de Precificação",
  "App Mobile",
  "DM Personalizada",
  "Tempo Real",
  "Multi-tenant",
  "White-label",
  "CRM Instagram"];

  // duplicar pra loop infinito
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((label, i) =>
        <span className="marquee-item" key={i}>
            <span>{label}</span>
            <span className="sep">✦</span>
          </span>
        )}
      </div>
    </div>);

}

/* ============ STATS ============ */

function Stats() {
  return (
    <section className="stats section" style={{ paddingTop: "72px", paddingBottom: "72px" }}>
      <div className="wrap">
        <div className="stats-grid">
          <div className="stat-cell reveal">
            <div className="stat-num">
              <AnimatedCounter to={120} suffix="+" />
            </div>
            <div className="stat-label">Intermediadores ativos</div>
          </div>
          <div className="stat-cell reveal delay-1">
            <div className="stat-num">
              <AnimatedCounter to={3500} suffix="+" />
            </div>
            <div className="stat-label">Pedidos por mês</div>
          </div>
          <div className="stat-cell reveal delay-2">
            <div className="stat-num">
              <AnimatedCounter to={98} suffix="%" />
            </div>
            <div className="stat-label">Satisfação dos usuários</div>
          </div>
          <div className="stat-cell reveal delay-3">
            <div className="stat-num">
              R$<AnimatedCounter to={4} />
            </div>
            <div className="stat-label">Por busca IA completa</div>
          </div>
        </div>
      </div>
    </section>);

}

/* ============ Exporta pro escopo global ============ */
Object.assign(window, { Nav, Hero, Marquee, Stats, AnimatedCounter });