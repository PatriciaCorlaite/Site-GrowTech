/* GrowTech — Seção MapaBrasil (cobertura nacional / inspiração map navigation Hubtown) */

function MapaBrasil() {
  // Cidades posicionadas em % do canvas (left/top), aproximando a geografia BR
  const cities = [
    { id: "mn", name: "Manaus",         uf: "AM", x: 24, y: 24 },
    { id: "be", name: "Belém",          uf: "PA", x: 47, y: 18 },
    { id: "fo", name: "Fortaleza",      uf: "CE", x: 64, y: 22 },
    { id: "re", name: "Recife",         uf: "PE", x: 72, y: 34 },
    { id: "sa", name: "Salvador",       uf: "BA", x: 67, y: 44 },
    { id: "bs", name: "Brasília",       uf: "DF", x: 51, y: 50 },
    { id: "bh", name: "Belo Horizonte", uf: "MG", x: 56, y: 60, hub: true },
    { id: "rj", name: "Rio de Janeiro", uf: "RJ", x: 62, y: 70 },
    { id: "sp", name: "São Paulo",      uf: "SP", x: 50, y: 68 },
    { id: "cw", name: "Curitiba",       uf: "PR", x: 48, y: 78 },
    { id: "po", name: "Porto Alegre",   uf: "RS", x: 43, y: 88 },
  ];

  const hub = cities.find((c) => c.hub);
  const arcs = [
    { to: "sp", delay: 0,   dur: 2.2 },
    { to: "rj", delay: 0.3, dur: 2.0 },
    { to: "sa", delay: 0.6, dur: 2.6 },
    { to: "bs", delay: 0.9, dur: 1.8 },
    { to: "fo", delay: 1.2, dur: 2.8 },
    { to: "re", delay: 1.5, dur: 3.0 },
    { to: "po", delay: 1.8, dur: 3.2 },
    { to: "cw", delay: 2.1, dur: 2.4 },
  ];
  const byId = Object.fromEntries(cities.map((c) => [c.id, c]));

  // Ticker de busca ativa
  const ticker = [
    { city: "Belo Horizonte", uf: "MG", car: "HB20 Sense 1.0 branco 2024",  n: 12 },
    { city: "São Paulo",      uf: "SP", car: "Tracker LTZ 1.2 cinza 2023",  n: 28 },
    { city: "Rio de Janeiro", uf: "RJ", car: "Onix LT 1.0 preto 2024",      n: 18 },
    { city: "Salvador",       uf: "BA", car: "Argo Drive 1.3 vermelho 2024", n: 9  },
    { city: "Curitiba",       uf: "PR", car: "Polo Track 1.0 prata 2024",   n: 14 },
    { city: "Fortaleza",      uf: "CE", car: "Kicks Sense 1.6 azul 2024",   n: 11 },
  ];
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % ticker.length), 2400);
    return () => clearInterval(id);
  }, []);
  const live = ticker[tick];

  // Path do arco com curvatura
  const arcPath = (a, b) => {
    const x1 = a.x, y1 = a.y, x2 = b.x, y2 = b.y;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.32 - 6;
    return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  };

  // Partículas ambientes (posições pseudo-aleatórias estáveis)
  const particles = Array.from({ length: 36 }, (_, i) => ({
    x: (i * 137.5) % 100,
    y: (i * 73.31 + 17) % 100,
    d: (i % 6) * 0.6 + 0.4,
    s: ((i * 13) % 4) + 2,
  }));

  return (
    <section className="mapa-section" id="cobertura" data-screen-label="Cobertura nacional">
      <div className="mapa-grid-bg" aria-hidden="true"></div>
      <div className="mapa-blob b1" aria-hidden="true"></div>
      <div className="mapa-blob b2" aria-hidden="true"></div>

      {/* Partículas ambientes */}
      <div className="mapa-particles" aria-hidden="true">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.x + "%",
              top: p.y + "%",
              animationDuration: 8 + p.s + "s",
              animationDelay: -p.d * 2 + "s",
            }}
          />
        ))}
      </div>

      <div className="wrap">
        <div className="mapa-head">
          <div>
            <span className="eyebrow reveal" style={{ color: "rgba(255,255,255,0.55)" }}>
              Cobertura nacional
            </span>
            <h2 className="section-title reveal delay-1" style={{ color: "var(--text-light)", marginTop: 14 }}>
              Brasil inteiro<br />
              <span className="gradient-text">procurando o seu carro.</span>
            </h2>
          </div>
          <p className="section-sub reveal delay-2" style={{ color: "rgba(255,255,255,0.65)" }}>
            Mais de 2.800 concessionárias indexadas em 27 estados. A IA dispara buscas em paralelo
            do hub do seu time pra todas as regiões relevantes — em segundos.
          </p>
        </div>

        <div className="mapa-stage reveal delay-3">
          {/* Sidebar */}
          <aside className="mapa-side">
            <div className="mapa-stat">
              <div className="lbl">Concessionárias ativas</div>
              <div className="val">2.847</div>
            </div>
            <div className="mapa-stat">
              <div className="lbl">Estados cobertos</div>
              <div className="val">27<span className="of">/27</span></div>
            </div>
            <div className="mapa-stat">
              <div className="lbl">Buscas hoje</div>
              <div className="val">
                <span className="live-dot"></span>
                3.412
              </div>
            </div>

            <div className="mapa-live">
              <div className="mapa-live-head">
                <span className="live-dot"></span>
                <span>Busca ao vivo</span>
              </div>
              <div className="mapa-live-body" key={tick}>
                <div className="mapa-live-car">{live.car}</div>
                <div className="mapa-live-meta">
                  <span>{live.city} · {live.uf}</span>
                  <span className="dot-sep">·</span>
                  <span className="n">{live.n} concessionárias</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Canvas */}
          <div className="mapa-canvas">
            <div className="mapa-canvas-tilt">
              {/* Grid topográfico de fundo */}
              <div className="mapa-topo" aria-hidden="true"></div>

              {/* SVG: arcos, anéis, sweep, packets, outline */}
              <svg className="mapa-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%"  stopColor="#00F57C" stopOpacity="0.95" />
                    <stop offset="60%" stopColor="#00D4FF" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#3366FF" stopOpacity="0.7" />
                  </linearGradient>
                  <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%"  stopColor="#00F57C" stopOpacity="0.6" />
                    <stop offset="60%" stopColor="#00F57C" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#00F57C" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="sweepGrad" cx="0%" cy="50%" r="100%">
                    <stop offset="0%"  stopColor="rgba(0,245,124,0)" />
                    <stop offset="80%" stopColor="rgba(0,245,124,0)" />
                    <stop offset="100%" stopColor="rgba(0,245,124,0.5)" />
                  </radialGradient>
                  <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="0.6" />
                  </filter>
                </defs>

                {/* Glow geral do hub */}
                <circle cx={hub.x} cy={hub.y} r="22" fill="url(#hubGlow)" />

                {/* Outline estilizado do Brasil */}
                <path
                  d="M 28 18 Q 38 12, 52 16 Q 64 14, 72 22 Q 80 28, 78 38 Q 76 46, 70 48 Q 64 48, 62 54 Q 60 62, 58 70 Q 54 80, 48 86 Q 42 92, 38 86 Q 32 78, 30 70 Q 26 62, 28 54 Q 26 46, 24 38 Q 22 28, 28 18 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="0.35"
                  strokeDasharray="0.6 1.2"
                />

                {/* Anéis concêntricos do hub (radar) */}
                {[0, 1.5, 3, 4.5].map((delay, i) => (
                  <circle
                    key={i}
                    cx={hub.x}
                    cy={hub.y}
                    fill="none"
                    stroke="#00F57C"
                    strokeWidth="0.18"
                    opacity="0"
                  >
                    <animate
                      attributeName="r"
                      from="1"
                      to="45"
                      dur="6s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0;0.55;0"
                      dur="6s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="stroke-width"
                      from="0.3"
                      to="0.05"
                      dur="6s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}

                {/* Radar sweep — linha rotacionando em torno do hub */}
                <g className="mapa-sweep">
                  <path
                    d={`M ${hub.x} ${hub.y} L ${hub.x + 40} ${hub.y}`}
                    stroke="url(#sweepGrad)"
                    strokeWidth="6"
                    fill="none"
                    opacity="0.55"
                  />
                </g>

                {/* Arcos + pacotes viajando */}
                {arcs.map((a, i) => {
                  const to = byId[a.to];
                  if (!to) return null;
                  const d = arcPath(hub, to);
                  const id = `arc-${a.to}`;
                  return (
                    <g key={a.to}>
                      <path
                        id={id}
                        d={d}
                        stroke="url(#arcGrad)"
                        strokeWidth="0.32"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray="0.5 1.3"
                        opacity="0.75"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to="-3"
                          dur={`${a.dur}s`}
                          repeatCount="indefinite"
                        />
                      </path>
                      {/* Pacote viajando */}
                      <circle r="0.55" fill="#00F57C" filter="url(#softGlow)">
                        <animateMotion
                          dur={`${a.dur}s`}
                          begin={`${a.delay}s`}
                          repeatCount="indefinite"
                          rotate="auto"
                        >
                          <mpath href={`#${id}`} />
                        </animateMotion>
                      </circle>
                      <circle r="0.35" fill="#ffffff">
                        <animateMotion
                          dur={`${a.dur}s`}
                          begin={`${a.delay}s`}
                          repeatCount="indefinite"
                          rotate="auto"
                        >
                          <mpath href={`#${id}`} />
                        </animateMotion>
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Cidades como nodes HTML */}
              {cities.map((c) => (
                <div
                  key={c.id}
                  className={"mapa-node" + (c.hub ? " hub" : "")}
                  style={{ left: c.x + "%", top: c.y + "%" }}
                >
                  <span className="ring"></span>
                  <span className="dot"></span>
                  <span className="label">
                    {c.name}
                    <span className="uf">{c.uf}</span>
                  </span>
                </div>
              ))}

              {/* Overlay UI */}
              <div className="mapa-canvas-head">
                <div className="seg seg-on">Hubs ativos</div>
                <div className="seg">Buscas ao vivo</div>
                <div className="seg">Heatmap</div>
              </div>

              <div className="mapa-canvas-stats">
                <span className="key">Hub principal</span>
                <span className="val">Belo Horizonte · MG</span>
              </div>

              <div className="mapa-coords">
                <span>LAT −15.78°</span>
                <span className="dot-sep">·</span>
                <span>LNG −47.93°</span>
                <span className="dot-sep">·</span>
                <span>ZOOM 04</span>
              </div>

              {/* Scanlines decorativas */}
              <div className="mapa-scanline" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { MapaBrasil });
