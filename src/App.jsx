// App root + Tweaks panel
const { useState, useEffect, useRef } = React;

const TWEAK_DEFAULTS = {
  "ringWidth": 22,
  "gaugeSize": 340,
  "showInfoSection": true,
  "heroAlign": "center",
  "accentHue": "ampel",
  "fontPair": "inter-tight",
  "showIllustration": true
};

function TweaksPanel({ visible, tweaks, setTweaks }) {
  const [open, setOpen] = useState(true);
  if (!visible) return null;

  const update = (patch) => {
    const next = { ...tweaks, ...patch };
    setTweaks(next);
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: patch }, "*");
  };

  return (
    <div className={`tweaks-panel ${open ? "" : "collapsed"}`}>
      <div className="tweaks-header">
        <span className="tweaks-title">Tweaks</span>
        <button className="tweaks-toggle" onClick={() => setOpen(o => !o)} aria-label="Toggle">
          {open ? "–" : "+"}
        </button>
      </div>
      {open && (
        <div className="tweaks-body">
          <label className="tweak">
            <span>Ring-Stärke</span>
            <input type="range" min="10" max="36" value={tweaks.ringWidth}
              onChange={e => update({ ringWidth: +e.target.value })} />
            <em>{tweaks.ringWidth}px</em>
          </label>

          <label className="tweak">
            <span>Tacho-Größe</span>
            <input type="range" min="260" max="420" step="10" value={tweaks.gaugeSize}
              onChange={e => update({ gaugeSize: +e.target.value })} />
            <em>{tweaks.gaugeSize}px</em>
          </label>

          <div className="tweak">
            <span>Hero-Ausrichtung</span>
            <div className="seg">
              {["left","center"].map(v => (
                <button key={v} className={tweaks.heroAlign === v ? "on" : ""}
                  onClick={() => update({ heroAlign: v })}>{v}</button>
              ))}
            </div>
          </div>

          <div className="tweak">
            <span>Typografie</span>
            <div className="seg">
              {[
                ["inter-tight", "Inter Tight"],
                ["fraunces", "Serif"],
                ["mono", "Mono"]
              ].map(([v,l]) => (
                <button key={v} className={tweaks.fontPair === v ? "on" : ""}
                  onClick={() => update({ fontPair: v })}>{l}</button>
              ))}
            </div>
          </div>

          <label className="tweak checkbox">
            <input type="checkbox" checked={tweaks.showInfoSection}
              onChange={e => update({ showInfoSection: e.target.checked })} />
            <span>Info-Sektion anzeigen</span>
          </label>

          <label className="tweak checkbox">
            <input type="checkbox" checked={tweaks.showIllustration}
              onChange={e => update({ showIllustration: e.target.checked })} />
            <span>Hero-Illustration</span>
          </label>
        </div>
      )}
    </div>
  );
}

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("hc_lang") || "de");
  const [food, setFood] = useState(null);
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const [tweaksVisible, setTweaksVisible] = useState(false);
  const resultRef = useRef(null);

  useEffect(() => { localStorage.setItem("hc_lang", lang); }, [lang]);

  // Edit-mode handshake
  useEffect(() => {
    const handler = (ev) => {
      const d = ev.data;
      if (!d || typeof d !== "object") return;
      if (d.type === "__activate_edit_mode") setTweaksVisible(true);
      if (d.type === "__deactivate_edit_mode") setTweaksVisible(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  // Scroll to result
  useEffect(() => {
    if (food && resultRef.current) {
      setTimeout(() => {
        const rect = resultRef.current.getBoundingClientRect();
        const top = window.scrollY + rect.top - 40;
        window.scrollTo({ top, behavior: "smooth" });
      }, 60);
    }
  }, [food]);

  const t = window.I18N[lang];

  // Dynamische Body-Klasse für Typografie
  useEffect(() => {
    document.body.dataset.font = tweaks.fontPair;
    document.body.dataset.hero = tweaks.heroAlign;
  }, [tweaks.fontPair, tweaks.heroAlign]);

  return (
    <>
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
              <circle cx="16" cy="16" r="14" fill="none" stroke="#0f1419" strokeWidth="1.5" />
              <path d="M16 6 A10 10 0 0 1 26 16" fill="none" stroke="#2E9D5B" strokeWidth="3" strokeLinecap="round" />
              <circle cx="16" cy="16" r="2.5" fill="#0f1419" />
            </svg>
          </div>
          <div className="brand-text">
            <div className="brand-name">{t.brand}</div>
            <div className="brand-tag">{t.tagline}</div>
          </div>
        </div>
        <LangToggle lang={lang} setLang={setLang} />
      </header>

      <main className="main">
        <section className={`hero hero-${tweaks.heroAlign}`}>
          <div className="hero-inner">
            <h1 className="hero-title">{t.headline}</h1>
            <p className="hero-intro">{t.intro}</p>

            <SearchField lang={lang} t={t} onSelect={setFood} tweaks={tweaks} />

            {!food && (
              <div className="hero-chips">
                {[
                  { de: "Tomate", en: "Tomato" },
                  { de: "Parmesan", en: "Parmesan" },
                  { de: "Rotwein", en: "Red wine" },
                  { de: "Apfel", en: "Apple" },
                  { de: "Lachs (frisch)", en: "Salmon (fresh)" }
                ].map(ex => {
                  const f = window.FOODS.find(x => x.de === ex.de);
                  if (!f) return null;
                  const lbl = lang === "de" ? f.de : f.en;
                  return (
                    <button key={lbl} className="chip" onClick={() => setFood(f)}>
                      <span className="chip-dot" style={{ background: window.colorForT(f.level / 3) }} />
                      {lbl}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {tweaks.showIllustration && !food && (
            <div className="hero-illu" aria-hidden="true">
              <svg viewBox="0 0 600 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <pattern id="stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <rect width="8" height="8" fill="transparent" />
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#E8EAE4" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="600" height="400" fill="url(#stripes)" opacity="0.5" />
              </svg>
            </div>
          )}
        </section>

        {food && (
          <section className="result-wrap" ref={resultRef}>
            <ResultCard food={food} lang={lang} t={t} tweaks={tweaks} onClose={() => setFood(null)} />
          </section>
        )}

        {tweaks.showInfoSection && <InfoSection t={t} />}
      </main>

      <footer className="footer">
        <div>{t.footer}</div>
        <div className="footer-right">© {new Date().getFullYear()} HistaminChecker</div>
      </footer>

      <TweaksPanel visible={tweaksVisible} tweaks={tweaks} setTweaks={setTweaks} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
