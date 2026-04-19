// Haupt-App: Suche + Autocomplete + Ergebnis + Info
const { useState, useMemo, useEffect, useRef } = React;

function normalize(s) {
  return (s || "").toString().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss");
}

function SearchField({ lang, t, onSelect, tweaks }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const boxRef = useRef(null);

  const suggestions = useMemo(() => {
    const nq = normalize(q.trim());
    if (!nq) return [];
    const field = lang === "de" ? "de" : "en";
    const altField = lang === "de" ? "en" : "de";
    // rank: startsWith > contains
    const starts = [];
    const contains = [];
    for (const f of window.FOODS) {
      const n1 = normalize(f[field]);
      const n2 = normalize(f[altField]);
      if (n1.startsWith(nq) || n2.startsWith(nq)) starts.push(f);
      else if (n1.includes(nq) || n2.includes(nq)) contains.push(f);
    }
    return [...starts, ...contains].slice(0, 8);
  }, [q, lang]);

  useEffect(() => { setActive(0); }, [suggestions.length]);

  useEffect(() => {
    const onDoc = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const commit = (food) => {
    if (!food) return;
    onSelect(food);
    setQ(lang === "de" ? food.de : food.en);
    setOpen(false);
    inputRef.current?.blur();
  };

  const onKey = (e) => {
    if (!open || suggestions.length === 0) {
      if (e.key === "Enter" && suggestions.length > 0) commit(suggestions[0]);
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => (a + 1) % suggestions.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => (a - 1 + suggestions.length) % suggestions.length); }
    else if (e.key === "Enter") { e.preventDefault(); commit(suggestions[active]); }
    else if (e.key === "Escape") { setOpen(false); }
  };

  const levels = t.levels;

  return (
    <div className="search-box" ref={boxRef}>
      <div className={`search-shell ${open && q ? "open" : ""}`}>
        <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={q}
          placeholder={t.searchPlaceholder}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          autoComplete="off"
          spellCheck="false"
        />
        {q && (
          <button className="search-clear" onClick={() => { setQ(""); inputRef.current?.focus(); }} aria-label="Clear">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      {open && q && (
        <div className="suggestions">
          {suggestions.length === 0 ? (
            <div className="sugg-empty">{t.noResults}</div>
          ) : (
            suggestions.map((f, i) => {
              const name = lang === "de" ? f.de : f.en;
              const cat = lang === "de" ? f.cat : f.catEn;
              return (
                <button
                  key={name}
                  className={`sugg ${i === active ? "active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => commit(f)}
                >
                  <span className="sugg-dot" style={{ background: window.colorForT(f.level / 3) }} />
                  <span className="sugg-name">{highlight(name, q)}</span>
                  <span className="sugg-cat">{cat}</span>
                  <span className="sugg-level">{levels[f.level]}</span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

function highlight(text, query) {
  const nq = normalize(query.trim());
  if (!nq) return text;
  const nt = normalize(text);
  const idx = nt.indexOf(nq);
  if (idx < 0) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + query.trim().length)}</mark>
      {text.slice(idx + query.trim().length)}
    </>
  );
}

function ResultCard({ food, lang, t, tweaks, onClose }) {
  const name = lang === "de" ? food.de : food.en;
  const cat = lang === "de" ? food.cat : food.catEn;
  const color = window.colorForT(food.level / 3);
  const rec = t.recommendation[food.level];

  return (
    <div className="result-card" key={food.de}>
      <button className="result-close" onClick={onClose} aria-label={t.backToSearch}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <div className="result-grid">
        <div className="result-gauge">
          <Gauge
            level={food.level}
            size={tweaks.gaugeSize}
            strokeWidth={tweaks.ringWidth}
            labels={t.levels}
          />
        </div>

        <div className="result-info">
          <div className="result-category">{cat}</div>
          <h2 className="result-name">{name}</h2>

          <div className="result-level">
            <span className="level-chip" style={{ background: color + "22", color }}>
              <span className="level-chip-dot" style={{ background: color }} />
              {t.levelShort[food.level]}
            </span>
          </div>

          <div className="result-rec">
            <div className="rec-label">{t.recommendationLabel}</div>
            <p className="rec-text">{rec}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoSection({ t }) {
  const blocks = [
    { title: t.whatIsHistamine, text: t.whatIsHistamineText, icon: "◐" },
    { title: t.hitTitle, text: t.hitText, icon: "◑" },
    { title: t.travelTitle, text: t.travelText, icon: "◒" },
  ];
  return (
    <section className="info-section">
      <div className="info-grid">
        {blocks.map((b, i) => (
          <article key={i} className="info-card">
            <div className="info-icon" aria-hidden="true">{b.icon}</div>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </article>
        ))}
      </div>
      <p className="disclaimer">{t.disclaimer}</p>
    </section>
  );
}

function LangToggle({ lang, setLang }) {
  return (
    <div className="lang-toggle" role="tablist" aria-label="Language">
      {["de","en"].map(l => (
        <button
          key={l}
          className={`lang-btn ${lang === l ? "active" : ""}`}
          onClick={() => setLang(l)}
          role="tab"
          aria-selected={lang === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

window.SearchField = SearchField;
window.ResultCard = ResultCard;
window.InfoSection = InfoSection;
window.LangToggle = LangToggle;
