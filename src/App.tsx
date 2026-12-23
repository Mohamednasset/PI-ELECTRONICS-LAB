import { useMemo, useState } from "react";
import {
  Activity, CircuitBoard, FolderOpen, Gauge, Library, Menu, Plus,
  Save, Settings, Share2, Trash2, Zap, Info, Play
} from "lucide-react";
import type { CircuitPart, ComponentKind } from "./types";
import { translations, languageOptions, type LanguageCode } from "./translations";

const componentSymbols: Record<ComponentKind, string> = {
  source: "V",
  resistor: "R",
  led: "D",
  ground: "GND",
};

const componentValues: Record<ComponentKind, string> = {
  source: "5V",
  resistor: "1kΩ",
  led: "Red",
  ground: "0V",
};

const initialParts: CircuitPart[] = [
  { id: "p1", kind: "source", x: 90, y: 100, value: "5V" },
  { id: "p2", kind: "resistor", x: 245, y: 100, value: "1kΩ" },
  { id: "p3", kind: "led", x: 395, y: 100, value: "Red" },
  { id: "p4", kind: "ground", x: 395, y: 205, value: "0V" },
];

function App() {
  const [language, setLanguage] = useState<LanguageCode>("ar");
  const t = translations[language];
  const direction = languageOptions.find((item) => item.code === language)?.direction ?? "ltr";
  const [parts, setParts] = useState<CircuitPart[]>(initialParts);
  const [selected, setSelected] = useState<string | null>("p2");
  const [projectName, setProjectName] = useState("دائرة LED تجريبية");
  const [notice, setNotice] = useState<{ key: keyof typeof translations.ar; component?: ComponentKind }>({ key: "initialNotice" });
  const [showLibrary, setShowLibrary] = useState(true);

  const selectedPart = useMemo(() => parts.find((part) => part.id === selected) ?? null, [parts, selected]);
  const palette = (Object.keys(componentSymbols) as ComponentKind[]).map((kind) => ({
    kind,
    label: t[kind],
    symbol: componentSymbols[kind],
    value: componentValues[kind],
  }));

  const noticeText = notice.key === "addedPart" && notice.component
    ? t.addedPart.replace("{component}", t[notice.component])
    : t[notice.key];

  function addPart(kind: ComponentKind) {
    const part: CircuitPart = {
      id: crypto.randomUUID(),
      kind,
      x: 80 + (parts.length % 4) * 75,
      y: 260 + Math.floor(parts.length / 4) * 65,
      value: componentValues[kind],
    };
    setParts((current) => [...current, part]);
    setSelected(part.id);
    setNotice({ key: "addedPart", component: kind });
  }

  function updateValue(value: string) {
    if (!selected) return;
    setParts((current) => current.map((part) => part.id === selected ? { ...part, value } : part));
  }

  function removeSelected() {
    if (!selected) return;
    setParts((current) => current.filter((part) => part.id !== selected));
    setSelected(null);
    setNotice({ key: "deleted" });
  }

  function saveProject() {
    const payload = { app: "PI ELECTRONICS LAB", version: "0.1.0", projectName, parts };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "pi-electronics-project.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice({ key: "downloaded" });
  }

  function loadProject(file?: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!Array.isArray(data.parts)) throw new Error("invalid");
        setParts(data.parts);
        setProjectName(typeof data.projectName === "string" ? data.projectName : t.importedProject);
        setSelected(null);
        setNotice({ key: "loaded" });
      } catch {
        setNotice({ key: "loadError" });
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="app-shell" dir={direction} lang={language}>
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><CircuitBoard size={25} /></div>
          <div><strong>{t.appName}</strong><small>{t.workspace}</small></div>
        </div>
        <div className="top-actions">
          <select value={language} onChange={(event) => setLanguage(event.target.value as LanguageCode)} aria-label={t.language}>
            {languageOptions.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
          </select>
          <span className="version">{t.version}</span>
          <button className="icon-btn" title={t.settings} aria-label={t.settings} onClick={() => setNotice({ key: "settingsLater" })}><Settings size={18} /></button>
        </div>
      </header>

      <main className="main">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><span className="live-dot" /> {t.engineeringWorkspace}</div>
            <h1>{t.welcome}</h1>
            <p>{t.intro}</p>
          </div>
          <div className="welcome-icon"><Zap size={32} /></div>
        </section>

        <section className="workspace">
          <aside className={`library-panel ${showLibrary ? "open" : "closed"}`}>
            <div className="panel-heading">
              <div><Library size={18} /><strong>{t.componentLibrary}</strong></div>
              <button className="text-icon" aria-label={t.componentLibrary} onClick={() => setShowLibrary((value) => !value)}><Menu size={18} /></button>
            </div>
            <p className="muted">{t.chooseComponent}</p>
            <div className="component-list">
              {palette.map((item) => (
                <button className="component-card" key={item.kind} onClick={() => addPart(item.kind)}>
                  <span className={`component-symbol ${item.kind}`}>{item.symbol}</span>
                  <span><b>{item.label}</b><small>{item.value}</small></span>
                  <Plus size={16} />
                </button>
              ))}
            </div>
            <div className="library-note"><Info size={16} /><span>{t.libraryFuture}</span></div>
          </aside>

          <section className="editor-panel">
            <div className="editor-toolbar">
              <div className="project-title">
                <span className="file-icon"><FolderOpen size={17} /></span>
                <input aria-label={t.projectName} title={t.projectName} value={projectName} onChange={(event) => setProjectName(event.target.value)} />
              </div>
              <div className="toolbar-actions">
                <button className="tool-btn" onClick={saveProject}><Save size={16} /> {t.save}</button>
                <label className="tool-btn upload-btn"><FolderOpen size={16} /> {t.open}
                  <input type="file" accept="application/json,.json" onChange={(event) => loadProject(event.target.files?.[0])} />
                </label>
                <button className="tool-btn simulate" onClick={() => setNotice({ key: "simulationUnavailable" })}><Play size={15} /> {t.simulate}</button>
              </div>
            </div>

            <div className="canvas-wrap">
              <div className="canvas-caption"><span>{t.designArea}</span><span>{parts.length} {t.componentsCount}</span></div>
              <svg className="circuit-canvas" viewBox="0 0 520 350" role="img" aria-label={t.circuitDrawing}>
                <defs>
                  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.2" fill="#cbd5e1" />
                  </pattern>
                </defs>
                <rect width="520" height="350" fill="url(#dots)" />
                <path d="M90 100 H245 M245 100 H395 M395 100 V205" stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 5" fill="none" />
                {parts.map((part) => {
                  const isSelected = selected === part.id;
                  const color = part.kind === "source" ? "#2563eb" : part.kind === "resistor" ? "#a16207" : part.kind === "led" ? "#dc2626" : "#475569";
                  return (
                    <g key={part.id} transform={`translate(${part.x},${part.y})`} onClick={() => setSelected(part.id)} className="svg-part">
                      {isSelected && <circle r="29" fill="#dbeafe" stroke="#2563eb" strokeDasharray="3 3" />}
                      {part.kind === "resistor" && <><path d="M-25 0 H-13 L-8 -9 L0 9 L8 -9 L13 0 H25" stroke={color} strokeWidth="3" fill="none" /><text y="30" textAnchor="middle" className="svg-label">{part.value}</text></>}
                      {part.kind === "source" && <><circle r="19" fill="white" stroke={color} strokeWidth="2.5" /><path d="M-8 0 H8 M0 -8 V8" stroke={color} strokeWidth="2" /><text y="32" textAnchor="middle" className="svg-label">{part.value}</text></>}
                      {part.kind === "led" && <><path d="M-18 -12 L4 0 L-18 12 Z" fill="#fecaca" stroke={color} strokeWidth="2" /><path d="M5 -14 V14 M10 -17 L18 -25 M14 -8 L22 -16" stroke={color} strokeWidth="2" fill="none" /><text y="34" textAnchor="middle" className="svg-label">{part.value}</text></>}
                      {part.kind === "ground" && <><path d="M0 -14 V0 M-16 0 H16 M-11 7 H11 M-5 14 H5" stroke={color} strokeWidth="2.5" fill="none" /><text y="31" textAnchor="middle" className="svg-label">GND</text></>}
                    </g>
                  );
                })}
              </svg>
              <div className="canvas-legend"><span><i className="legend-dot selected" /> {t.selectedItem}</span><span><i className="legend-line" /> {t.guideLines}</span></div>
            </div>

            <div className="status-strip"><Activity size={16} /><span>{noticeText}</span></div>
          </section>

          <aside className="properties-panel">
            <div className="panel-heading"><div><Settings size={18} /><strong>{t.properties}</strong></div></div>
            {selectedPart ? (
              <div className="properties-content">
                <div className="selected-preview">{componentSymbols[selectedPart.kind]}</div>
                <label>{t.componentType}</label>
                <div className="readonly-field">{t[selectedPart.kind]}</div>
                <label htmlFor="part-value">{t.valueDescription}</label>
                <input id="part-value" className="value-input" aria-label={t.valueDescription} value={selectedPart.value} onChange={(event) => updateValue(event.target.value)} />
                <label>{t.itemId}</label>
                <div className="readonly-field code">{selectedPart.id}</div>
                <button className="danger-btn" onClick={removeSelected}><Trash2 size={16} /> {t.deleteItem}</button>
              </div>
            ) : <div className="empty-state">{t.selectItem}</div>}
          </aside>
        </section>

        <section className="bottom-grid">
          <div className="info-card"><div className="info-icon"><Gauge size={20} /></div><div><b>{t.simulationCard}</b><p>{t.simulationDescription}</p></div></div>
          <div className="info-card"><div className="info-icon"><Share2 size={20} /></div><div><b>{t.filesCard}</b><p>{t.filesDescription}</p></div></div>
        </section>
        <footer>{t.appName} <span>•</span> {t.footerStatus} <span>•</span> {t.safety}</footer>
      </main>
    </div>
  );
}

export default App;
