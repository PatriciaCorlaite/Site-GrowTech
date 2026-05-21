/* GrowTech — componentes React (parte 2: FUNCIONALIDADES, COMO FUNCIONA, DASHBOARD, PREÇOS, DEPOIMENTOS, CTA FINAL, FOOTER) */

/* ============ FUNCIONALIDADES ============ */

function Features() {
  const items = [
  {
    icon: "💬",
    title: "WhatsApp Inteligente",
    desc:
    "Lojista manda mensagem em linguagem natural. A IA interpreta e cria o pedido automaticamente, sem formulários."
  },
  {
    icon: "🔍",
    title: "Busca Google + Instagram",
    desc:
    "IA varre os dois canais em paralelo, cruza dados e entrega leads ranqueados por score de match."
  },
  {
    icon: "✍️",
    title: "DM Personalizada por IA",
    desc:
    "Mensagem única por loja levando em conta bio, posts recentes e o veículo ofertado."
  },
  {
    icon: "📱",
    title: "App Mobile Nativo",
    desc:
    "Vendedor registra ligações em 3 toques. Dashboard atualiza em tempo real via SignalR."
  },
  {
    icon: "🤖",
    title: "IA de Precificação",
    desc:
    "Aprende o preço médio por modelo e região. Avisa quando é hora de fechar."
  },
  {
    icon: "⚡",
    title: "Tempo Real",
    desc:
    "Dashboard atualiza ao vivo quando o vendedor registra. Sem dar F5."
  }];

  return (
    <section className="features section" id="funcionalidades" data-screen-label="Funcionalidades">
      <div className="wrap">
        <div className="features-head">
          <div>
            <span className="eyebrow reveal">Funcionalidades</span>
            <h2 className="section-title reveal delay-1" style={{ marginTop: 14 }}>
              Tudo que o seu time precisa,<br />
              <span className="gradient-text">automatizado.</span>
            </h2>
          </div>
          <p className="section-sub reveal delay-2">
            Seis frentes que operam juntas, do primeiro contato no WhatsApp até o fechamento
            do pedido. Sem integrações soltas, sem dado em planilha.
          </p>
        </div>

        <div className="features-grid">
          {items.map((it, i) =>
          <article key={i} className={"feature-card reveal delay-" + (i % 3 + 1)}>
              <div className="feature-icon">{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </article>
          )}
        </div>
      </div>
    </section>);

}

/* ============ COMO FUNCIONA (timeline) ============ */

function ComoFunciona() {
  const steps = [
  {
    icon: "💬",
    title: "O cliente faz o pedido pelo WhatsApp",
    desc: "A solicitação chega de forma simples, como uma conversa normal."
  },
  {
    icon: "🤖",
    title: "A IA interpreta o pedido",
    desc: "O sistema identifica modelo, versão, ano, cor, localização e outras características importantes."
  },
  {
    icon: "🔍",
    title: "A GrowTech busca oportunidades",
    desc:
    "A plataforma procura opções compatíveis em canais digitais e bases conectadas."
  },
  {
    icon: "📞",
    title: "O vendedor recebe leads priorizados",
    desc: "Os contatos são organizados por potencial de match, região e chance de fechamento."
  },
  {
    icon: "✅",
    title: "O gestor acompanha tudo em tempo real",
    desc:
    "Pedidos, ligações, negociações e resultados ficam centralizados em um único painel."
  }];

  return (
    <section className="how section" id="como-funciona" data-screen-label="Como funciona">
      <div className="wrap">
        <div className="how-head">
          <span className="eyebrow reveal">Como funciona</span>
          <h2 className="section-title reveal delay-1" style={{ marginTop: 14 }}>
            Do pedido ao fechamento,<br />
            <span className="gradient-text">tudo no fluxo certo.</span>
          </h2>
          <p className="section-sub reveal delay-2">
            A GrowTech reduz trabalho manual, organiza a operação e coloca a IA para buscar
            oportunidades enquanto seu time foca em vender.
          </p>
        </div>

        <div className="timeline">
          {steps.map((s, i) =>
          <div key={i} className={"tl-step reveal delay-" + (i + 1)}>
              <div className="tl-marker">{s.icon}</div>
              <div className="tl-card">
                <div className="tl-card-body">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
                <div className="tl-num">{String(i + 1).padStart(2, "0")}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

/* ============ DASHBOARD MOCK ============ */

function DashboardPreview() {
  // SVG chart path — duas linhas decorativas
  const points1 = "0,140 40,120 80,135 120,100 160,110 200,80 240,90 280,55 320,65 360,40 400,52 440,30 480,42";
  const points2 = "0,160 40,150 80,148 120,138 160,130 200,118 240,115 280,98 320,90 360,75 400,72 440,55 480,60";

  return (
    <section className="dash-section section" id="dashboard" data-screen-label="Dashboard">
      <div className="wrap">
        <div className="dash-head">
          <span className="eyebrow reveal">Painel completo</span>
          <h2 className="section-title reveal delay-1" style={{ marginTop: 14 }}>
            Controle total da operação<br /><span className="gradient-text">em tempo real.</span>
          </h2>
          <p className="section-sub reveal delay-2">
            Veja tudo o que está acontecendo: pedidos abertos, vendedores ativos, contatos realizados,
            oportunidades encontradas e negócios fechados.
          </p>
        </div>

        <div className="dash-mock reveal delay-3">
          {/* Sidebar */}
          <aside className="dash-side">
            <div className="dash-side-brand">
              <span className="dot"></span>GrowTech Radar
            </div>
            <div className="dash-side-item active"><span className="ico">⌂</span>Dashboard</div>
            <div className="dash-side-item"><span className="ico">📋</span>Pedidos</div>
            <div className="dash-side-item"><span className="ico">🔍</span>Busca IA</div>
            <div className="dash-side-item"><span className="ico">📞</span>Ligações</div>
            <div className="dash-side-item"><span className="ico">💬</span>WhatsApp</div>
            <div className="dash-side-item"><span className="ico">👥</span>Vendedores</div>
            <div className="dash-side-item"><span className="ico">⚙</span>Ajustes</div>
          </aside>

          {/* Main */}
          <div className="dash-main">
            <div className="dash-topbar">
              <h5>Visão geral · Hoje</h5>
              <span className="pill">Ao vivo</span>
            </div>

            <div className="dash-kpis">
              <div className="dash-kpi">
                <div className="label">Pedidos abertos</div>
                <div className="value">128</div>
                <div className="delta">↑ 18% vs ontem</div>
              </div>
              <div className="dash-kpi">
                <div className="label">Ligações hoje</div>
                <div className="value">412</div>
                <div className="delta">↑ 7%</div>
              </div>
              <div className="dash-kpi">
                <div className="label">Match IA</div>
                <div className="value">87%</div>
                <div className="delta">↑ 3%</div>
              </div>
              <div className="dash-kpi">
                <div className="label">Tempo médio</div>
                <div className="value">2h14</div>
                <div className="delta down">↓ 22min</div>
              </div>
            </div>

            <div className="dash-chart">
              <div className="dash-chart-head">
                <div className="t">Pedidos fechados nos últimos 30 dias</div>
                <div className="legend">
                  <span className="l"><span className="dot" style={{ background: "#00F57C" }}></span>Fechados</span>
                  <span className="l"><span className="dot" style={{ background: "#00D4FF" }}></span>Abertos</span>
                </div>
              </div>
              <svg viewBox="0 0 480 180" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#00F57C" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#00F57C" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                {[40, 80, 120, 160].map((y) =>
                <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="rgba(255,255,255,0.04)" />
                )}
                {/* Area fill 1 */}
                <polyline
                  points={points1 + " 480,180 0,180"}
                  fill="url(#g1)" />
                
                <polyline
                  points={points1}
                  fill="none"
                  stroke="#00F57C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
                
                {/* Line 2 */}
                <polyline
                  points={points2 + " 480,180 0,180"}
                  fill="url(#g2)" />
                
                <polyline
                  points={points2}
                  fill="none"
                  stroke="#00D4FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="4 4"
                  opacity="0.85" />
                
                {/* Markers */}
                <circle cx="440" cy="30" r="4" fill="#00F57C" />
                <circle cx="440" cy="30" r="8" fill="#00F57C" opacity="0.25" />
              </svg>
            </div>

            <div className="dash-bottom">
              <div className="dash-table">
                <h6>Pedidos recentes</h6>
                <div className="dash-row">
                  <div>
                    <div className="car">HB20 Sense 1.0 — branco 2024</div>
                    <div className="city">Belo Horizonte · MG</div>
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>2 min</div>
                  <div className="status run">Buscando</div>
                </div>
                <div className="dash-row">
                  <div>
                    <div className="car">Tracker LTZ 1.2 — cinza 2023</div>
                    <div className="city">Contagem · MG</div>
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>18 min</div>
                  <div className="status ok">Fechado</div>
                </div>
                <div className="dash-row">
                  <div>
                    <div className="car">Onix LT 1.0 — preto 2024</div>
                    <div className="city">Betim · MG</div>
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>42 min</div>
                  <div className="status pend">Aguardando</div>
                </div>
                <div className="dash-row">
                  <div>
                    <div className="car">Argo Drive 1.3 — vermelho 2024</div>
                    <div className="city">Nova Lima · MG</div>
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>1h</div>
                  <div className="status ok">Fechado</div>
                </div>
              </div>

              <div className="dash-table">
                <h6>Top vendedores</h6>
                <div className="dash-row" style={{ gridTemplateColumns: "1fr auto" }}>
                  <div className="car">Rodrigo A.</div>
                  <div className="status ok">28 fechados</div>
                </div>
                <div className="dash-row" style={{ gridTemplateColumns: "1fr auto" }}>
                  <div className="car">Mariana S.</div>
                  <div className="status ok">24 fechados</div>
                </div>
                <div className="dash-row" style={{ gridTemplateColumns: "1fr auto" }}>
                  <div className="car">João F.</div>
                  <div className="status ok">21 fechados</div>
                </div>
                <div className="dash-row" style={{ gridTemplateColumns: "1fr auto" }}>
                  <div className="car">Patrícia O.</div>
                  <div className="status ok">19 fechados</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

/* ============ PREÇOS ============ */

function Pricing() {
  const [annual, setAnnual] = React.useState(false);

  const plans = [
  {
    name: "Starter",
    monthly: 297,
    desc: "Para times pequenos começando a organizar a operação.",
    featured: false,
    features: [
    { ok: true, t: "Até 2 vendedores" },
    { ok: true, t: "30 pedidos / mês" },
    { ok: true, t: "WhatsApp automatizado" },
    { ok: true, t: "Painel do gestor" },
    { ok: true, t: "Suporte por e-mail" },
    { ok: false, t: "App mobile" },
    { ok: false, t: "Busca IA Google + Instagram" },
    { ok: false, t: "DM personalizada por IA" },
    { ok: false, t: "Multi-empresa" }]

  },
  {
    name: "Pro",
    monthly: 597,
    desc: "Time crescendo e precisando de IA na operação.",
    featured: true,
    badge: "Mais popular",
    features: [
    { ok: true, t: "Até 8 vendedores" },
    { ok: true, t: "Pedidos ilimitados" },
    { ok: true, t: "WhatsApp automatizado" },
    { ok: true, t: "App mobile iOS + Android" },
    { ok: true, t: "Busca IA Google + Instagram" },
    { ok: true, t: "DM personalizada por IA" },
    { ok: true, t: "IA de precificação" },
    { ok: true, t: "Suporte prioritário" },
    { ok: false, t: "Multi-empresa" }]

  },
  {
    name: "Enterprise",
    monthly: 1197,
    desc: "Operações maiores, com múltiplas filiais ou white-label.",
    featured: false,
    features: [
    { ok: true, t: "Tudo do plano Pro" },
    { ok: true, t: "Vendedores ilimitados" },
    { ok: true, t: "Multi-empresa white-label" },
    { ok: true, t: "Relatórios avançados" },
    { ok: true, t: "API completa" },
    { ok: true, t: "Gerente de sucesso dedicado" },
    { ok: true, t: "SLA garantido em contrato" }]

  }];


  const fmt = (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: 0 });

  return (
    <section className="pricing section" id="precos" data-screen-label="Precos">
      <div className="wrap">
        <div className="pricing-head">
          <span className="eyebrow reveal">Preços</span>
          <h2 className="section-title reveal delay-1" style={{ marginTop: 14 }}>
            Um plano para cada<br />
            <span className="gradient-text">estágio do seu time.</span>
          </h2>
          <p className="section-sub reveal delay-2">
            Comece grátis por 14 dias em qualquer plano. Sem cartão de crédito, sem multa de saída.
          </p>
        </div>

        <div className="toggle-row reveal">
          <span className={"label" + (!annual ? " active" : "")}>Mensal</span>
          <button
            className={"toggle" + (annual ? " on" : "")}
            onClick={() => setAnnual((a) => !a)}
            aria-label="Alternar entre mensal e anual">
            
            <span className="knob"></span>
          </button>
          <span className={"label" + (annual ? " active" : "")}>Anual</span>
          <span className="discount-pill">−20% no anual</span>
        </div>

        <div className="price-grid">
          {plans.map((p, i) => {
            const price = annual ? Math.round(p.monthly * 0.8) : p.monthly;
            return (
              <article
                key={p.name}
                className={"price-card reveal delay-" + (i + 1) + (p.featured ? " featured" : "")}>
                
                {p.badge && <div className="price-badge">{p.badge}</div>}
                <div>
                  <div className="price-name">{p.name}</div>
                  <p style={{ fontSize: 14, color: p.featured ? "rgba(255,255,255,0.6)" : "var(--muted-light)", marginTop: 8 }}>
                    {p.desc}
                  </p>
                </div>

                <div className="price-value">
                  <span className="currency">R$</span>
                  <span className="v">{fmt(price)}</span>
                  <span className="per">/mês</span>
                </div>
                {annual &&
                <div style={{ fontSize: 12.5, color: p.featured ? "rgba(255,255,255,0.55)" : "var(--muted-light)", marginTop: -10 }}>
                    cobrado anualmente · R$ {fmt(price * 12)}
                  </div>
                }

                <ul className="price-feat-list">
                  {p.features.map((f, j) =>
                  <li key={j} className={f.ok ? "" : "no"}>
                      <span className="check">{f.ok ? "✓" : "×"}</span>
                      <span>{f.t}</span>
                    </li>
                  )}
                </ul>

                <a className="price-cta" href="#cta-final">
                  {p.featured ? "Começar teste grátis →" : "Escolher " + p.name + " →"}
                </a>
              </article>);

          })}
        </div>
      </div>
    </section>);

}

/* ============ DEPOIMENTOS ============ */

function Testimonials() {
  const items = [
  {
    ava: "CM",
    name: "Carlos Mendes",
    role: "Gestor de Intermediação · BH/MG",
    avaClass: "ta-1",
    quote:
    "Antes eu perdia o controle de quais concessionárias meus vendedores já tinham ligado. Hoje o sistema organiza tudo e a IA me avisa quando o preço está bom para fechar. Triplicamos o número de pedidos fechados por mês."
  },
  {
    ava: "RA",
    name: "Rodrigo Alves",
    role: "Vendedor Autônomo · Betim/MG",
    avaClass: "ta-2",
    quote:
    "O app mobile mudou minha rotina. Registro cada ligação em 2 toques e recebo notificação push de novos pedidos. A busca no Instagram com IA me economiza 2 horas por dia."
  },
  {
    ava: "PS",
    name: "Patrícia Souza",
    role: "Lojista Parceira · Contagem/MG",
    avaClass: "ta-3",
    quote:
    "Agora mando mensagem no WhatsApp pedindo o carro e recebo a confirmação automática com o código do pedido. Antes eu ligava e ficava sem saber se foi registrado."
  }];

  return (
    <section className="testi section" id="depoimentos" data-screen-label="Depoimentos">
      <div className="wrap">
        <div className="testi-head">
          <span className="eyebrow reveal">Depoimentos</span>
          <h2 className="section-title reveal delay-1" style={{ marginTop: 14 }}>
            Quem usa, <span className="gradient-text">fala por nós.</span>
          </h2>
        </div>

        <div className="testi-grid">
          {items.map((t, i) =>
          <article key={i} className={"testi-card reveal delay-" + (i + 1)}>
              <p className="testi-quote">{t.quote}</p>
              <div className="testi-author">
                <div className={"testi-ava " + t.avaClass}>{t.ava}</div>
                <div className="meta">
                  <div className="name">{t.name}</div>
                  <div className="role">{t.role}</div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}

/* ============ CTA FINAL ============ */

function CTAFinal() {
  return (
    <section className="cta-final" id="cta-final" data-screen-label="CTA Final">
      <div className="cta-final-blob b1" aria-hidden="true"></div>
      <div className="cta-final-blob b2" aria-hidden="true"></div>
      <div className="wrap">
        <div className="cta-final-inner">
          <span className="eyebrow reveal" style={{ color: "rgba(255,255,255,0.6)" }}>
            Começa em 5 minutos
          </span>
          <h2 className="cta-final-title reveal delay-1">
            Pronto para vender mais com <span className="gradient-text">menos esforço?</span>
          </h2>
          <p className="cta-final-sub reveal delay-2">
            Configure sua conta em poucos minutos. Importe sua base de lojistas, conecte o
            WhatsApp e comece a receber pedidos automaticamente.
          </p>
          <a className="btn-primary-hero reveal delay-3" href="#" style={{ marginTop: 8 }}>
            Começar grátis por 14 dias →
          </a>
          <div className="cta-guarantees reveal delay-4">
            <span className="g"><span className="check">✓</span>Sem cartão de crédito</span>
            <span className="g"><span className="check">✓</span>14 dias grátis</span>
            <span className="g"><span className="check">✓</span>Cancele quando quiser</span>
            <span className="g"><span className="check">✓</span>Suporte em português</span>
          </div>
        </div>
      </div>
    </section>);

}

/* ============ FOOTER ============ */

function Footer() {
  return (
    <footer className="foot" data-screen-label="Footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="b">
              <img src="logo.png" alt="GrowTech" />
            </div>
            <p>
              Automação inteligente para oportunidades reais. A plataforma de IA para times de
              intermediação automotiva.
            </p>
          </div>
          <div className="foot-col">
            <h5>Produto</h5>
            <ul>
              <li><a href="#funcionalidades">Funcionalidades</a></li>
              <li><a href="#como-funciona">Como funciona</a></li>
              <li><a href="#precos">Preços</a></li>
              <li><a href="#dashboard">Dashboard</a></li>
              <li><a href="#">Aplicativo mobile</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Empresa</h5>
            <ul>
              <li><a href="#">Sobre nós</a></li>
              <li><a href="#depoimentos">Clientes</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Carreiras</a></li>
              <li><a href="#">Contato</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Legal</h5>
            <ul>
              <li><a href="#">Termos de uso</a></li>
              <li><a href="#">Privacidade</a></li>
              <li><a href="#">LGPD</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bot">
          <span>© 2026 GrowTech · Minas Gerais</span>
          <div style={{ display: "flex", gap: 18 }}>
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </div>
    </footer>);

}

/* ============ Export ============ */
Object.assign(window, {
  Features,
  ComoFunciona,
  DashboardPreview,
  Pricing,
  Testimonials,
  CTAFinal,
  Footer
});