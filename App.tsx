import React, { useState, useRef, useEffect } from "react";

const GOLD = "#d4a017";
const GREEN = "#00c07f";
const BLACK = "#0f172a";
const DEEP = "#f1f5fb";
const CARD = "#ffffff";
const BORDER = "#cbd5e8";
const GRAY = "#64748b";
const WHITE = "#0f172a";
const WA_NUMBER = "593984847722";

const contentDB = {
  finanzas: {
    es: { titles: ["5 errores que te mantienen en quiebra (aunque ganes bien)", "El método 50-30-20 que nadie te enseñó en la escuela", "Cómo construir un fondo de emergencia desde $0"], hook: "La mayoría de personas comete el mismo error con su dinero todos los meses... y ni siquiera lo saben." },
    en: { titles: ["5 Money Mistakes Keeping You Broke (Even With a Good Salary)", "The 50-30-20 Rule Nobody Taught You in School", "How to Build an Emergency Fund From Zero"], hook: "Most people make the same financial mistake every single month — and they have no idea they're doing it." }
  },
  salud: {
    es: { titles: ["Deja de hacer esto si quieres dormir mejor esta noche", "7 hábitos matutinos que realmente cambian tu vida", "Por qué el 90% de las dietas fracasan"], hook: "Si tienes problemas para dormir, probablemente estés haciendo esto mal sin saberlo." },
    en: { titles: ["Stop Doing This If You Want Better Sleep Tonight", "7 Morning Habits That Actually Change Your Life", "Why 90% of Diets Fail (And What to Do Instead)"], hook: "If you're struggling to sleep, you're probably making this one mistake without even realizing it." }
  },
  tecnologia: {
    es: { titles: ["5 herramientas de IA que cambiarán tu trabajo antes de 2026", "ChatGPT vs Claude: cuál usar para cada tarea", "Cómo ganar dinero con IA sin saber programar"], hook: "La inteligencia artificial ya está cambiando el trabajo — y la mayoría no está preparada." },
    en: { titles: ["5 AI Tools That Will Change Your Work Before 2026", "ChatGPT vs Claude: Which One to Use for Each Task", "How to Make Money With AI Without Coding"], hook: "Artificial intelligence is already changing work — and most people are completely unprepared." }
  },
  historia: {
    es: { titles: ["El secreto que los imperios más poderosos ocultaron por siglos", "La civilización perdida que cambiaría todo lo que sabemos", "3 conspiraciones históricas que resultaron ser verdad"], hook: "Lo que te enseñaron en la escuela sobre la historia es solo la mitad de la verdad." },
    en: { titles: ["The Secret Empires Hid For Centuries", "The Lost Civilization That Would Change Everything", "3 Historical Conspiracies That Turned Out to Be True"], hook: "What they taught you about history in school is only half the story." }
  },
  motivacion: {
    es: { titles: ["Por qué sigues fallando tus metas (la verdad que nadie dice)", "El hábito de 5 minutos que tienen todos los exitosos", "Deja de esperar motivación: haz esto en su lugar"], hook: "Si llevas meses sin cumplir tus metas, el problema no es la falta de disciplina. Es esto." },
    en: { titles: ["Why You Keep Failing Your Goals (The Truth Nobody Tells You)", "The 5-Minute Habit Every Successful Person Has", "Stop Waiting for Motivation: Do This Instead"], hook: "If you've been failing your goals for months, the problem isn't discipline. It's this." }
  }
};

const fmtMoney = n => "$" + Math.round(n).toLocaleString("es");
const fmtVistas = n => n >= 1000000 ? "1,000,000" : n >= 1000 ? (n / 1000).toFixed(0) + "K" : n.toString();

const steps = [
  { icon: "🎯", title: "Definimos el nicho", desc: "Analizamos tendencias y elegimos el tema ideal: rentable, con audiencia activa y sin saturación." },
  { icon: "⚙️", title: "Configuramos el sistema", desc: "Conectamos las IAs, configuramos la automatización y dejamos el canal listo para producir sin intervención manual." },
  { icon: "🤖", title: "La IA produce y publica", desc: "Cada semana se generan guiones, voces IA, se monta el video y se publica automáticamente." },
  { icon: "💰", title: "Tú recibes tu parte", desc: "El canal genera ingresos por YouTube Ads. Tú recibes el 65% directo. Mensualmente recibes tu reporte." }
];

function Dot({ color = GOLD, pulse = false }: { color?: string; pulse?: boolean }) {
  return (
    <span style={{
      display: "inline-block", width: 8, height: 8, borderRadius: "50%",
      background: color, marginRight: 6, flexShrink: 0,
      animation: pulse ? "pulse 2s infinite" : "none"
    }} />
  );
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.2rem", color: "#d4a017", lineHeight: 1 }}>{num}</div>
      <div style={{ color: "#94a3b8", fontSize: "0.7rem", marginTop: 4, letterSpacing: 1 }}>{label}</div>
    </div>
  );
}

function Section({ id, bg, children }: { id?: string; bg: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ background: bg, padding: "3.5rem 1rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: "monospace", fontSize: "0.68rem", letterSpacing: 3, textTransform: "uppercase", color: GOLD, marginBottom: 8 }}>{children}</div>;
}

function Title({ children, size = "2.2rem" }: { children: React.ReactNode; size?: string }) {
  return <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: size, letterSpacing: 1, lineHeight: 1, marginBottom: 8 }}>{children}</h2>;
}

function Sub({ children }: { children: React.ReactNode }) {
  return <p style={{ color: GRAY, fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1.8rem", maxWidth: 480 }}>{children}</p>;
}

// ── CALCULATOR ──
function Calculator() {
  const [meses, setMeses] = useState(6);
  const [vistas, setVistas] = useState(10000);
  const [idioma, setIdioma] = useState(0);
  const [videos, setVideos] = useState(3);

  const cpm = idioma === 0 ? 2.5 : 7.5;
  const nombreIdioma = idioma === 0 ? "Español" : "Inglés";
  const videosAlMes = videos * 4.3;
  const vistasTotal = vistas * videosAlMes;
  const bruto = (vistasTotal / 1000) * cpm;
  const factor = Math.min(1, 0.3 + (meses / 18) * 0.7);
  const brutoAjustado = bruto * factor;
  const tuya = brutoAjustado * 0.65;
  const gestion = brutoAjustado * 0.35;
  const progreso = Math.min(100, (meses / 6) * 50 + (videos / 3) * 20 + (vistas / 200000) * 30);

  const sliderStyle = { width: "100%", accentColor: GOLD, cursor: "pointer" };
  const labelRow = { display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: "0.82rem", color: GRAY };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, background: BORDER }}>
      {/* Controls */}
      <div style={{ background: CARD, padding: "1.8rem 1.4rem" }}>
        {[
          { label: "Meses de antigüedad", val: meses + " mes" + (meses === 1 ? "" : "es"), min: 1, max: 18, step: 1, set: setMeses, cur: meses },
          { label: "Vistas por video", val: fmtVistas(vistas) + " vistas", min: 1000, max: 1000000, step: 5000, set: setVistas, cur: vistas },
          { label: "Idioma", val: nombreIdioma, min: 0, max: 1, step: 1, set: v => setIdioma(+v), cur: idioma, extra: true },
          { label: "Videos por semana", val: videos + " videos", min: 2, max: 5, step: 1, set: setVideos, cur: videos },
        ].map((s, i) => (
          <div key={i} style={{ marginBottom: "1.5rem" }}>
            <div style={labelRow}>
              <span>{s.label}</span>
              <span style={{ color: GOLD, fontFamily: "monospace", fontSize: "0.85rem" }}>{s.val}</span>
            </div>
            <input type="range" style={sliderStyle} min={s.min} max={s.max} step={s.step} value={s.cur}
              onChange={e => s.set(e.target.value)} />
            {s.extra && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", color: GRAY, marginTop: 3 }}>
                <span>🇪🇸 ES ($2–4 CPM)</span><span>🇺🇸 EN ($5–12 CPM)</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Result */}
      <div style={{ background: DEEP, padding: "1.8rem 1.4rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: GRAY, fontSize: "0.68rem", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Tu ingreso mensual estimado</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "3.2rem", color: GREEN, lineHeight: 1 }}>{fmtMoney(tuya)}</div>
          <div style={{ color: GRAY, fontSize: "0.75rem", marginBottom: "1.2rem" }}>Canal en {nombreIdioma} · {meses} meses · {videos} videos/sem</div>
          <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: "1rem" }}>
            {[
              ["Ingresos brutos canal", fmtMoney(brutoAjustado), false],
              ["Tu parte (65%)", fmtMoney(tuya), false],
              ["Gestión del sistema (35%)", fmtMoney(gestion), false],
              ["Ingreso neto tuyo", fmtMoney(tuya), true],
            ].map(([label, val, bold], i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", padding: "0.35rem 0", borderTop: bold ? `1px solid ${BORDER}` : "none", marginTop: bold ? 4 : 0, color: bold ? WHITE : GRAY }}>
                <span>{label}</span>
                <span style={{ fontFamily: "monospace", color: bold ? GREEN : WHITE }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "1.2rem" }}>
          <div style={{ fontSize: "0.7rem", color: GRAY, marginBottom: 5 }}>Progreso hacia monetización completa</div>
          <div style={{ height: 5, background: BORDER, borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: progreso + "%", background: `linear-gradient(90deg, ${GOLD}, ${GREEN})`, borderRadius: 3, transition: "width 0.4s ease" }} />
          </div>
          <div style={{ fontSize: "0.7rem", color: GRAY, marginTop: 4 }}>
            {progreso >= 100 ? "✅ Listo para monetización completa" : `~${Math.round(progreso)}% hacia monetización`}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── SIMULATOR ──
function Simulator() {
  const [niche, setNiche] = useState("finanzas");
  const [lang, setLang] = useState("es");
  const [keyword, setKeyword] = useState("");
  const [messages, setMessages] = useState([{ type: "sys", text: "<span style='color:#e2e8f0'>Sistema listo. Elige nicho y presiona <b style='color:#d4a017'>Generar</b> para ver cómo la IA produce un video completo.</span>" }]);
  const [running, setRunning] = useState(false);
  const feedRef = useRef(null);

  useEffect(() => { if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight; }, [messages]);

  const nicheLabel = { finanzas: "Finanzas personales", salud: "Salud y bienestar", tecnologia: "Tecnología e IA", historia: "Historia y misterios", motivacion: "Motivación y éxito" }[niche];
  const langLabel = lang === "es" ? "Español 🇪🇸" : "English 🇺🇸";

  async function run() {
    if (running) return;
    setRunning(true);
    const data = contentDB[niche][lang];
    const title = data.titles[Math.floor(Math.random() * data.titles.length)];
    const pubDay = ["Martes", "Miércoles", "Jueves", "Viernes"][Math.floor(Math.random() * 4)];
    const pubHour = ["14:00", "15:00", "18:00", "19:00"][Math.floor(Math.random() * 4)];

    const msgs = [
      { type: "sys", text: `🚀 Iniciando pipeline — <b>${nicheLabel}</b> · ${langLabel}`, delay: 0 },
      { type: "typing", delay: 800 },
      { type: "ai", text: `🔍 Analizando tendencias en <b>${nicheLabel}</b>... 3 temas con alto potencial esta semana. Seleccionando el de mayor engagement.`, delay: 2300 },
      { type: "typing", delay: 2500 },
      { type: "ai", text: `📌 <b>Título:</b> "${title}"<br>📊 Score CTR estimado: <code style="color:${GREEN}">8.7/10</code>`, delay: 4200 },
      { type: "typing", delay: 4400 },
      { type: "ai", text: `✍️ <b>Guion generado</b> — 1,200 palabras · ~8 min de video<br><br><i>"${data.hook}"</i><br><br>Estructura: Hook → Problema → 3 puntos → CTA`, delay: 6200 },
      { type: "typing", delay: 6400 },
      { type: "ai", text: `🎙️ Enviando a <b>ElevenLabs</b>... Voz natural generada. Duración: <code style="color:${GREEN}">7:43 min</code>`, delay: 8200 },
      { type: "typing", delay: 8400 },
      { type: "ai", text: `🎬 <b>Pictory montando el video:</b><br>• 47 clips de stock relevantes<br>• Sincronización con voz IA<br>• Subtítulos automáticos<br>• Música copyright-free`, delay: 10200 },
      { type: "typing", delay: 10400 },
      { type: "ai", text: `🖼️ <b>Miniatura generada:</b> texto en primer plano, fondo contrastado, CTR esperado <code style="color:${GREEN}">9.1%</code>`, delay: 12200 },
      { type: "typing", delay: 12400 },
      { type: "sys", text: `✅ <b>Video listo</b> — Publicación programada: <code style="color:${GREEN}">${pubDay} ${pubHour}</code><br>Tags SEO: ✓ &nbsp;Descripción: ✓ &nbsp;Miniatura: ✓<br><br>👤 <b>Tu tiempo invertido: 0 minutos</b>`, delay: 14000 },
    ];

    setMessages([{ type: "sys", text: `🚀 Iniciando pipeline — <b>${nicheLabel}</b> · ${langLabel}` }]);

    for (let i = 1; i < msgs.length; i++) {
      const m = msgs[i];
      await new Promise(r => setTimeout(r, m.delay - msgs[i - 1].delay));
      setMessages(prev => {
        const filtered = prev.filter(x => x.type !== "typing");
        return m.type === "typing" ? [...filtered, m] : [...filtered, m];
      });
    }
    setRunning(false);
  }

  const inputStyle = { width: "100%", background: "#0f172a", border: "1px solid #334155", color: "#e2e8f0", padding: "0.6rem 0.8rem", fontFamily: "inherit", fontSize: "0.82rem", outline: "none", marginBottom: "0.8rem" };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 2, background: BORDER, minHeight: 440 }}>
      <div style={{ background: "#1e293b", padding: "1.5rem 1.2rem" }}>
        <div style={{ marginBottom: "0.8rem" }}>
          <div style={{ fontSize: "0.72rem", color: GRAY, marginBottom: 4 }}>Nicho del canal</div>
          <select value={niche} onChange={e => setNiche(e.target.value)} style={{ ...inputStyle, marginBottom: "0.8rem", color: "#e2e8f0" }}>
            <option value="finanzas">Finanzas personales</option>
            <option value="salud">Salud y bienestar</option>
            <option value="tecnologia">Tecnología e IA</option>
            <option value="historia">Historia y misterios</option>
            <option value="motivacion">Motivación y éxito</option>
          </select>
          <div style={{ fontSize: "0.72rem", color: "#cbd5e8", marginBottom: 4 }}>Idioma</div>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ ...inputStyle, marginBottom: "0.8rem", color: "#e2e8f0" }}>
            <option value="es">🇪🇸 Español</option>
            <option value="en">🇺🇸 Inglés</option>
          </select>
          <div style={{ fontSize: "0.72rem", color: "#cbd5e8", marginBottom: 4 }}>Subtema específico (opcional)</div>
          <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="ej: cómo ahorrar con sueldo mínimo" style={inputStyle} />
        </div>
        <button onClick={run} disabled={running} style={{
          width: "100%", background: running ? BORDER : GOLD, color: running ? GRAY : BLACK,
          border: "none", padding: "0.8rem", fontFamily: "inherit", fontWeight: 700,
          fontSize: "0.85rem", cursor: running ? "not-allowed" : "pointer"
        }}>
          {running ? "⏳ Generando..." : "▶ Generar video"}
        </button>
        <div style={{ marginTop: "1.2rem", paddingTop: "1.2rem", borderTop: `1px solid ${BORDER}`, fontSize: "0.7rem", color: "#94a3b8", lineHeight: 1.8 }}>
          🤖 Claude AI<br />⚡ n8n automatización<br />🎙️ ElevenLabs voz<br />🎬 Pictory montaje
        </div>
      </div>

      {/* Feed */}
      <div style={{ background: "#0f172a", padding: "1.2rem", display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: "monospace", fontSize: "0.65rem", letterSpacing: 2, color: "#94a3b8", marginBottom: "1rem", display: "flex", alignItems: "center", gap: 6 }}>
          <Dot color={GREEN} pulse /> TERMINAL DE PRODUCCIÓN IA
        </div>
        <div ref={feedRef} style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", animation: "fadeUp 0.3s ease forwards" }}>
              <div style={{
                width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                background: m.type === "ai" ? GOLD : BORDER,
                color: m.type === "ai" ? BLACK : GRAY,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.6rem", fontWeight: 700, marginTop: 2
              }}>
                {m.type === "ai" ? "IA" : m.type === "typing" ? "IA" : "SYS"}
              </div>
              <div style={{
                background: m.type === "sys" ? "rgba(45,255,126,0.05)" : CARD,
                border: `1px solid ${m.type === "sys" ? "rgba(45,255,126,0.2)" : BORDER}`,
                padding: "0.65rem 0.9rem", fontSize: "0.8rem", lineHeight: 1.6, flex: 1
              }}>
                {m.type === "typing" ? (
                  <div style={{ display: "flex", gap: 4, alignItems: "center", padding: "2px 0" }}>
                    {[0, 0.2, 0.4].map((d, j) => (
                      <span key={j} style={{ width: 5, height: 5, borderRadius: "50%", background: GRAY, display: "inline-block", animation: `bounce 1.2s ${d}s infinite` }} />
                    ))}
                  </div>
                ) : (
                  <span style={{color: "#e2e8f0"}} dangerouslySetInnerHTML={{ __html: m.text }} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── CONTACT ──
function Contact() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nivel, setNivel] = useState("");
  const [msg, setMsg] = useState("");

  const inputStyle = { width: "100%", background: CARD, border: `1px solid ${BORDER}`, color: WHITE, padding: "0.9rem 1rem", fontFamily: "inherit", fontSize: "0.88rem", outline: "none", marginBottom: "0.8rem", display: "block" };

  function submit() {
    if (!name || !email) return alert("Por favor ingresa tu nombre y contacto.");
    setSent(true);
  }

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
      <Tag>// siguiente paso</Tag>
      <Title size="2.6rem">¿Listo para tu canal <span style={{ color: GOLD }}>automático</span>?</Title>
      <Sub>Trabajamos con pocos clientes para garantizar calidad. Cuéntanos tu situación y evaluamos si el modelo encaja contigo.</Sub>
      {sent ? (
        <div style={{ background: "rgba(45,255,126,0.05)", border: "1px solid rgba(45,255,126,0.3)", color: GREEN, padding: "1.5rem", fontSize: "0.9rem" }}>
          ✅ Mensaje recibido. También puedes escribirnos directo por WhatsApp al +593 984 847 722 para respuesta inmediata.
        </div>
      ) : (
        <div style={{ textAlign: "left" }}>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" style={inputStyle} />
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Tu email o WhatsApp" style={inputStyle} />
          <select value={nivel} onChange={e => setNivel(e.target.value)} style={{ ...inputStyle, background: CARD }}>
            <option value="" disabled>¿Cuánto sabes de YouTube?</option>
            <option>Nada, quiero empezar desde cero</option>
            <option>Tengo canal pero no genera ingresos</option>
            <option>Genero algo pero quiero escalar</option>
          </select>
          <textarea value={msg} onChange={e => setMsg(e.target.value)} placeholder="¿Qué nicho te interesa o qué tienes en mente?" rows={3}
            style={{ ...inputStyle, resize: "none" }} />
          <button onClick={submit} style={{
            width: "100%", background: GOLD, color: BLACK, border: "none",
            padding: "1rem", fontFamily: "inherit", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer",
            marginBottom: "0.8rem"
          }}>
            Quiero mi canal automatizado →
          </button>
          <a href={"https://wa.me/" + WA_NUMBER + "?text=Hola!%20Vi%20tu%20demo%20de%20canal%20YouTube%20con%20IA%20y%20me%20interesa%20saber%20m%C3%A1s."}
            target="_blank" rel="noopener noreferrer"
            style={{
              display: "block", width: "100%", background: "#25D366", color: "#fff",
              border: "none", padding: "1rem", fontFamily: "inherit", fontWeight: 700,
              fontSize: "0.95rem", cursor: "pointer", textDecoration: "none",
              textAlign: "center", boxSizing: "border-box"
            }}>
            💬 Escribir por WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}

// ── MAIN APP ──
export default function App() {
  const [tab, setTab] = useState("hero");
  const tabs = [
    { id: "hero", label: "Inicio" },
    { id: "como", label: "Cómo funciona" },
    { id: "calc", label: "Calculadora" },
    { id: "sim", label: "Demo IA" },
    { id: "contacto", label: "Contacto" },
  ];

  return (
    <div style={{ background: BLACK, color: WHITE, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-5px)} }
        input, select, textarea { color: #f0eff5; }
        select option { background: #111114; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0a0a0a; } ::-webkit-scrollbar-thumb { background: #2a2a32; border-radius: 2px; }
      `}</style>

      {/* NAV TABS */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(15,23,42,0.97)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${BORDER}`, overflowX: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 0, padding: "0 0.5rem", minWidth: "max-content" }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.1rem", letterSpacing: 2, color: GOLD, padding: "1rem 1rem", flexShrink: 0 }}>
            CANAL IA ▸
          </div>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "none", border: "none", color: tab === t.id ? '#f1f5fb' : '#94a3b8',
              padding: "1rem 0.8rem", cursor: "pointer", fontSize: "0.78rem", fontFamily: "inherit",
              fontWeight: tab === t.id ? 600 : 400, borderBottom: tab === t.id ? `2px solid ${GOLD}` : "2px solid transparent",
              whiteSpace: "nowrap", transition: "all 0.2s"
            }}>{t.label}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      {tab === "hero" && (
        <div style={{ padding: "3rem 1rem 4rem", position: "relative", overflow: "hidden", minHeight: "80vh", display: "flex", alignItems: "center" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(245,200,66,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(245,200,66,0.1)", border: "1px solid rgba(245,200,66,0.3)", color: GOLD, fontSize: "0.68rem", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", padding: "0.35rem 0.9rem", marginBottom: "1.5rem" }}>
              <Dot pulse /> Sistema activo · 100% automatizado
            </div>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3.5rem, 12vw, 7rem)", lineHeight: 0.9, letterSpacing: 2, marginBottom: "1.2rem", color: "#f1f5f9" }}>
              Tu canal de<br /><span style={{ color: GOLD }}>YouTube</span><br />
              <span style={{ color: GRAY, fontSize: "0.6em" }}>sin que tú aparezcas</span>
            </h1>
            <p style={{ color: "#94a3b8", fontSize: "1rem", lineHeight: 1.7, marginBottom: "2rem", maxWidth: 440 }}>
              Lanzamos y operamos tu canal con <strong style={{ color: "#f1f5f9" }}>inteligencia artificial</strong>. Guiones, voces, videos y publicación — todo automático. Tú solo cobras los ingresos.
            </p>
            <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
              <button onClick={() => setTab("calc")} style={{ background: GOLD, color: BLACK, border: "none", padding: "0.9rem 1.8rem", fontFamily: "inherit", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer" }}>
                ¿Cuánto puedo ganar? →
              </button>
              <button onClick={() => setTab("sim")} style={{ background: "transparent", color: "#f1f5f9", border: "1px solid rgba(255,255,255,0.3)", padding: "0.9rem 1.8rem", fontFamily: "inherit", fontSize: "0.9rem", cursor: "pointer" }}>
                Ver demo en vivo
              </button>
            </div>
            <div style={{ display: "flex", gap: "2rem", marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.1)", flexWrap: "wrap" }}>
              {[["$0", "Inversión inicial"], ["3", "Videos / semana"], ["100%", "Gestionado por IA"], ["65%", "Tus ingresos"]].map(([n, l]) => (
                <Stat key={l} num={n} label={l} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CÓMO FUNCIONA */}
      {tab === "como" && (
        <Section id="como" bg={BLACK}>
          <Tag>// proceso</Tag>
          <Title>Del acuerdo al ingreso en 4 pasos</Title>
          <Sub>No necesitas saber de YouTube, edición ni contenido. Nosotros construimos todo el sistema.</Sub>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 2, background: BORDER }}>
            {steps.map((s, i) => (
              <div key={i} style={{ background: "#1e293b", padding: "2rem 1.5rem", position: "relative", overflow: "hidden" }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "4rem", color: "rgba(212,160,23,0.18)", position: "absolute", top: 4, right: 12, lineHeight: 1 }}>{i + 1}</div>
                <div style={{ fontSize: "1.6rem", marginBottom: "1rem" }}>{s.icon}</div>
                <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.5rem", color: "#f1f5fb" }}>{s.title}</div>
                <div style={{ color: "#94a3b8", fontSize: "0.82rem", lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* CALCULADORA */}
      {tab === "calc" && (
        <Section id="calc" bg={BLACK}>
          <Tag>// proyección financiera</Tag>
          <Title>Calcula tu ingreso pasivo</Title>
          <Sub>Ajusta los parámetros y ve cuánto podrías ganar con tu canal automatizado.</Sub>
          <Calculator />
          <div style={{ marginTop: "1.5rem", padding: "1rem 1.2rem", background: CARD, border: `1px solid ${BORDER}`, borderLeft: `3px solid ${GOLD}`, fontSize: "0.78rem", color: GRAY, lineHeight: 1.7 }}>
            💡 <strong style={{ color: WHITE }}>Contexto:</strong> El salario básico en Ecuador es $460/mes. Con 10 canales activos, el sistema genera ~$2,314/mes neto trabajando 8–10 horas semanales.
          </div>
        </Section>
      )}

      {/* SIMULADOR */}
      {tab === "sim" && (
        <Section id="sim" bg={BLACK}>
          <Tag>// demo en vivo</Tag>
          <Title>Así genera tu canal un video</Title>
          <Sub>Elige nicho e idioma y ve cómo la IA produce un video completo paso a paso.</Sub>
          <Simulator />
        </Section>
      )}

      {/* CONTACTO */}
      {tab === "contacto" && (
        <Section id="contacto" bg={BLACK}>
          <Contact />
        </Section>
      )}

      {/* FOOTER */}
      <footer style={{ background: "#0f172a", borderTop: "1px solid #1e293b", padding: "1.5rem 1rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.72rem", color: GRAY, flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1rem", color: GOLD, letterSpacing: 2 }}>CANAL IA ▸</span>
        <span>Sistema automatizado con IA · Quito, Ecuador</span>
        <span>© 2025</span>
      </footer>
    </div>
  );
}
