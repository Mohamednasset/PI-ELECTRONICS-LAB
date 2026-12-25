import { useMemo, useState } from "react";
import {
  Activity, CircuitBoard, FolderOpen, Gauge, Library, Menu, Plus,
  Save, Settings, Share2, Trash2, Zap, Info, Play
} from "lucide-react";
import type {
  CircuitPart, ComponentKind, CircuitConnection, CircuitTerminal
} from "./types";
import { getPartTerminals } from "./circuitTerminals";
import {
  createConnection, removeConnectionsForPart
} from "./circuitConnections";
import { translations, languageOptions, type LanguageCode } from "./translations";

const componentSymbols: Record<ComponentKind, string> = {
  source: "V", resistor: "R", led: "D", ground: "GND",
};
const componentValues: Record<ComponentKind, string> = {
  source: "5V", resistor: "1kΩ", led: "Red", ground: "0V",
};
const initialParts: CircuitPart[] = [
  { id: "p1", kind: "source", x: 90, y: 100, value: "5V" },
  { id: "p2", kind: "resistor", x: 245, y: 100, value: "1kΩ" },
  { id: "p3", kind: "led", x: 395, y: 100, value: "Red" },
  { id: "p4", kind: "ground", x: 395, y: 205, value: "0V" },
];

const wiringText = {
  ar: {
    wireMode: "وضع التوصيل", startWire: "بدء توصيل", cancelWire: "إلغاء التوصيل",
    chooseFirst: "اضغط على الطرف الأول للسلك.", chooseSecond: "اختر طرفاً من مكوّن آخر لإكمال التوصيل.",
    connectionAdded: "تم إنشاء التوصيل الكهربائي.", invalidConnection: "هذا التوصيل غير صالح أو موجود بالفعل.",
    connectionsCount: "توصيلات", deleteConnection: "حذف التوصيل",
    actualWires: "التوصيلات الكهربائية الفعلية", selectedConnection: "توصيل محدد",
    terminal: "طرف توصيل", wireHelp: "فعّل وضع التوصيل ثم اختر طرفين من مكوّنين مختلفين.",
    noConnection: "لا يوجد توصيل محدد."
  },
  en: {
    wireMode: "Wiring mode", startWire: "Start wiring", cancelWire: "Cancel wiring",
    chooseFirst: "Select the first wire terminal.", chooseSecond: "Select a terminal on another component.",
    connectionAdded: "Electrical connection created.", invalidConnection: "This connection is invalid or already exists.",
    connectionsCount: "connections", deleteConnection: "Delete connection",
    actualWires: "Actual electrical connections", selectedConnection: "Selected connection",
    terminal: "Terminal", wireHelp: "Enable wiring mode, then select terminals on two different components.",
    noConnection: "No connection selected."
  },
  fr: {
    wireMode: "Mode câblage", startWire: "Commencer le câblage", cancelWire: "Annuler",
    chooseFirst: "Sélectionnez la première borne.", chooseSecond: "Sélectionnez une borne sur un autre composant.",
    connectionAdded: "Connexion électrique créée.", invalidConnection: "Connexion invalide ou déjà existante.",
    connectionsCount: "connexions", deleteConnection: "Supprimer la connexion",
    actualWires: "Connexions électriques réelles", selectedConnection: "Connexion sélectionnée",
    terminal: "Borne", wireHelp: "Activez le câblage puis sélectionnez deux bornes de composants différents.",
    noConnection: "Aucune connexion sélectionnée."
  },
  de: {
    wireMode: "Verdrahtungsmodus", startWire: "Verdrahtung starten", cancelWire: "Abbrechen",
    chooseFirst: "Ersten Anschluss auswählen.", chooseSecond: "Anschluss an einer anderen Komponente auswählen.",
    connectionAdded: "Elektrische Verbindung erstellt.", invalidConnection: "Verbindung ungültig oder bereits vorhanden.",
    connectionsCount: "Verbindungen", deleteConnection: "Verbindung löschen",
    actualWires: "Tatsächliche elektrische Verbindungen", selectedConnection: "Ausgewählte Verbindung",
    terminal: "Anschluss", wireHelp: "Verdrahtungsmodus aktivieren und zwei Anschlüsse verschiedener Komponenten wählen.",
    noConnection: "Keine Verbindung ausgewählt."
  },
  es: {
    wireMode: "Modo de cableado", startWire: "Iniciar cableado", cancelWire: "Cancelar",
    chooseFirst: "Seleccione el primer terminal.", chooseSecond: "Seleccione un terminal de otro componente.",
    connectionAdded: "Conexión eléctrica creada.", invalidConnection: "Conexión no válida o ya existente.",
    connectionsCount: "conexiones", deleteConnection: "Eliminar conexión",
    actualWires: "Conexiones eléctricas reales", selectedConnection: "Conexión seleccionada",
    terminal: "Terminal", wireHelp: "Active el cableado y seleccione terminales de dos componentes distintos.",
    noConnection: "No hay conexión seleccionada."
  },
  zh: {
    wireMode: "接线模式", startWire: "开始接线", cancelWire: "取消接线",
    chooseFirst: "选择第一个接线端。", chooseSecond: "选择另一个元件上的接线端。",
    connectionAdded: "电气连接已创建。", invalidConnection: "连接无效或已经存在。",
    connectionsCount: "条连接", deleteConnection: "删除连接",
    actualWires: "实际电气连接", selectedConnection: "已选连接",
    terminal: "接线端", wireHelp: "开启接线模式，然后选择两个不同元件的接线端。",
    noConnection: "未选择连接。"
  },
  ru: {
    wireMode: "Режим соединения", startWire: "Начать соединение", cancelWire: "Отмена",
    chooseFirst: "Выберите первую клемму.", chooseSecond: "Выберите клемму другого компонента.",
    connectionAdded: "Электрическое соединение создано.", invalidConnection: "Соединение недопустимо или уже существует.",
    connectionsCount: "соединений", deleteConnection: "Удалить соединение",
    actualWires: "Реальные электрические соединения", selectedConnection: "Выбранное соединение",
    terminal: "Клемма", wireHelp: "Включите режим соединения и выберите клеммы двух разных компонентов.",
    noConnection: "Соединение не выбрано."
  },
} as const;

function isComponentKind(value: unknown): value is ComponentKind {
  return value === "source" || value === "resistor" || value === "led" || value === "ground";
}

function validateProject(data: any): {
  parts: CircuitPart[];
  connections: CircuitConnection[];
} {
  if (!data || !Array.isArray(data.parts)) throw new Error("Invalid project");
  const ids = new Set<string>();
  const parts: CircuitPart[] = data.parts.map((part: any) => {
    if (!part || typeof part.id !== "string" || !part.id ||
        !isComponentKind(part.kind) || !Number.isFinite(part.x) ||
        !Number.isFinite(part.y) || typeof part.value !== "string" ||
        ids.has(part.id)) throw new Error("Invalid component");
    ids.add(part.id);
    return { id: part.id, kind: part.kind, x: part.x, y: part.y, value: part.value };
  });
  const validTerminals = new Map<string, CircuitTerminal>();
  parts.forEach((part) => getPartTerminals(part).forEach((terminal) => validTerminals.set(terminal.id, terminal)));
  const rawConnections = Array.isArray(data.connections) ? data.connections : [];
  const seen = new Set<string>();
  const connections: CircuitConnection[] = rawConnections.map((connection: any) => {
    if (!connection || typeof connection.id !== "string" ||
        typeof connection.fromPartId !== "string" || typeof connection.toPartId !== "string" ||
        typeof connection.fromTerminalId !== "string" || typeof connection.toTerminalId !== "string") {
      throw new Error("Invalid connection");
    }
    const from = validTerminals.get(connection.fromTerminalId);
    const to = validTerminals.get(connection.toTerminalId);
    if (!from || !to || from.partId !== connection.fromPartId ||
        to.partId !== connection.toPartId || from.partId === to.partId) {
      throw new Error("Invalid connection endpoints");
    }
    const pair = [from.id, to.id].sort().join("|");
    if (seen.has(pair)) throw new Error("Duplicate connection");
    seen.add(pair);
    return {
      id: connection.id, fromPartId: from.partId, fromTerminalId: from.id,
      toPartId: to.partId, toTerminalId: to.id,
    };
  });
  return { parts, connections };
}

function App() {
  const [language, setLanguage] = useState<LanguageCode>("ar");
  const t = translations[language];
  const w = wiringText[language];
  const direction = languageOptions.find((item) => item.code === language)?.direction ?? "ltr";
  const [parts, setParts] = useState<CircuitPart[]>(initialParts);
  const [connections, setConnections] = useState<CircuitConnection[]>([]);
  const [selected, setSelected] = useState<string | null>("p2");
  const [selectedConnection, setSelectedConnection] = useState<string | null>(null);
  const [wireMode, setWireMode] = useState(false);
  const [pendingTerminal, setPendingTerminal] = useState<string | null>(null);
  const [wireNotice, setWireNotice] = useState("");
  const [projectName, setProjectName] = useState("دائرة LED تجريبية");
  const [notice, setNotice] = useState<{ key: keyof typeof translations.ar; component?: ComponentKind }>({ key: "initialNotice" });
  const [showLibrary, setShowLibrary] = useState(true);

  const selectedPart = useMemo(() => parts.find((part) => part.id === selected) ?? null, [parts, selected]);
  const terminals = useMemo(() => parts.flatMap(getPartTerminals), [parts]);
  const terminalMap = useMemo(() => new Map(terminals.map((terminal) => [terminal.id, terminal])), [terminals]);
  const palette = (Object.keys(componentSymbols) as ComponentKind[]).map((kind) => ({
    kind, label: t[kind], symbol: componentSymbols[kind], value: componentValues[kind],
  }));
  const noticeText = wireNotice || (notice.key === "addedPart" && notice.component
    ? t.addedPart.replace("{component}", t[notice.component])
    : t[notice.key]);

  function addPart(kind: ComponentKind) {
    const part: CircuitPart = {
      id: crypto.randomUUID(), kind,
      x: 80 + (parts.length % 4) * 75,
      y: 260 + Math.floor(parts.length / 4) * 65,
      value: componentValues[kind],
    };
    setParts((current) => [...current, part]);
    setSelected(part.id);
    setSelectedConnection(null);
    setWireNotice("");
    setNotice({ key: "addedPart", component: kind });
  }

  function updateValue(value: string) {
    if (!selected) return;
    setParts((current) => current.map((part) => part.id === selected ? { ...part, value } : part));
  }

  function removeSelected() {
    if (!selected) return;
    setParts((current) => current.filter((part) => part.id !== selected));
    setConnections((current) => removeConnectionsForPart(current, selected));
    setSelected(null);
    setSelectedConnection(null);
    setWireNotice("");
    setNotice({ key: "deleted" });
  }

  function toggleWireMode() {
    setWireMode((current) => !current);
    setPendingTerminal(null);
    setSelectedConnection(null);
    setWireNotice(wireMode ? "" : w.chooseFirst);
  }

  function handleTerminalClick(terminal: CircuitTerminal) {
    if (!wireMode) return;
    setWireNotice("");
    if (!pendingTerminal) {
      setPendingTerminal(terminal.id);
      setWireNotice(w.chooseSecond);
      return;
    }
    const from = terminalMap.get(pendingTerminal);
    if (!from) {
      setPendingTerminal(terminal.id);
      setWireNotice(w.chooseSecond);
      return;
    }
    const connection = createConnection(from, terminal, connections);
    if (!connection) {
      setWireNotice(w.invalidConnection);
      setPendingTerminal(null);
      return;
    }
    setConnections((current) => [...current, connection]);
    setPendingTerminal(null);
    setWireMode(false);
    setSelected(null);
    setSelectedConnection(connection.id);
    setWireNotice(w.connectionAdded);
  }

  function deleteSelectedConnection() {
    if (!selectedConnection) return;
    setConnections((current) => current.filter((connection) => connection.id !== selectedConnection));
    setSelectedConnection(null);
    setWireNotice("");
  }

  function saveProject() {
    const payload = {
      app: "PI ELECTRONICS LAB", version: "0.2.0", projectName, parts, connections,
    };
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
        const project = validateProject(data);
        setParts(project.parts);
        setConnections(project.connections);
        setProjectName(typeof data.projectName === "string" ? data.projectName : t.importedProject);
        setSelected(null);
        setSelectedConnection(null);
        setWireMode(false);
        setPendingTerminal(null);
        setWireNotice("");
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
                <button className={`tool-btn ${wireMode ? "simulate" : ""}`} onClick={toggleWireMode}>
                  <Share2 size={16} /> {wireMode ? w.cancelWire : w.startWire}
                </button>
              </div>
            </div>

            <div className="canvas-wrap">
              <div className="canvas-caption">
                <span>{t.designArea}</span>
                <span>{parts.length} {t.componentsCount} · {connections.length} {w.connectionsCount}</span>
              </div>
              <svg className="circuit-canvas" viewBox="0 0 520 350" role="img" aria-label={t.circuitDrawing}>
                <defs>
                  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.2" fill="#cbd5e1" />
                  </pattern>
                </defs>
                <rect width="520" height="350" fill="url(#dots)" />
                {connections.map((connection) => {
                  const from = terminalMap.get(connection.fromTerminalId);
                  const to = terminalMap.get(connection.toTerminalId);
                  if (!from || !to) return null;
                  const active = selectedConnection === connection.id;
                  return (
                    <g key={connection.id} onClick={() => {
                      setSelectedConnection(connection.id);
                      setSelected(null);
                    }} style={{ cursor: "pointer" }}>
                      <line x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                        stroke="transparent" strokeWidth="16" />
                      <line x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                        stroke={active ? "#2563eb" : "#16a34a"} strokeWidth={active ? 4 : 3}
                        strokeLinecap="round" />
                    </g>
                  );
                })}
                {parts.map((part) => {
                  const isSelected = selected === part.id;
                  const color = part.kind === "source" ? "#2563eb" : part.kind === "resistor" ? "#a16207" : part.kind === "led" ? "#dc2626" : "#475569";
                  return (
                    <g key={part.id} transform={`translate(${part.x},${part.y})`}
                      onClick={() => {
                        if (wireMode) return;
                        setSelected(part.id);
                        setSelectedConnection(null);
                      }} className="svg-part">
                      {isSelected && <circle r="29" fill="#dbeafe" stroke="#2563eb" strokeDasharray="3 3" />}
                      {part.kind === "resistor" && <>
                        <path d="M-35 0 H-13 L-8 -9 L0 9 L8 -9 L13 0 H35" stroke={color} strokeWidth="3" fill="none" />
                        <text y="30" textAnchor="middle" className="svg-label">{part.value}</text>
                      </>}
                      {part.kind === "source" && <>
                        <path d="M-40 0 H-19 M19 0 H40" stroke={color} strokeWidth="2.5" />
                        <circle r="19" fill="white" stroke={color} strokeWidth="2.5" />
                        <path d="M-8 0 H8 M0 -8 V8" stroke={color} strokeWidth="2" />
                        <text y="32" textAnchor="middle" className="svg-label">{part.value}</text>
                      </>}
                      {part.kind === "led" && <>
                        <path d="M-25 0 H-18 M4 0 H25" stroke={color} strokeWidth="2.5" />
                        <path d="M-18 -12 L4 0 L-18 12 Z" fill="#fecaca" stroke={color} strokeWidth="2" />
                        <path d="M5 -14 V14 M10 -17 L18 -25 M14 -8 L22 -16" stroke={color} strokeWidth="2" fill="none" />
                        <text y="34" textAnchor="middle" className="svg-label">{part.value}</text>
                      </>}
                      {part.kind === "ground" && <>
                        <path d="M0 -20 V0 M-16 0 H16 M-11 7 H11 M-5 14 H5" stroke={color} strokeWidth="2.5" fill="none" />
                        <text y="31" textAnchor="middle" className="svg-label">GND</text>
                      </>}
                    </g>
                  );
                })}
                {terminals.map((terminal) => {
                  const active = pendingTerminal === terminal.id;
                  return (
                    <g key={terminal.id} onClick={(event) => {
                      event.stopPropagation();
                      handleTerminalClick(terminal);
                    }} role="button" tabIndex={0}
                      aria-label={`${w.terminal}: ${terminal.name}`}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") handleTerminalClick(terminal);
                      }} style={{ cursor: wireMode ? "crosshair" : "default" }}>
                      <circle cx={terminal.x} cy={terminal.y} r="10" fill="transparent" />
                      <circle cx={terminal.x} cy={terminal.y} r={active ? 6 : 4}
                        fill={active ? "#f59e0b" : wireMode ? "#2563eb" : "#64748b"}
                        stroke="white" strokeWidth="1.5" />
                    </g>
                  );
                })}
              </svg>
              <div className="canvas-legend">
                <span><i className="legend-dot selected" /> {t.selectedItem}</span>
                <span><i className="legend-line" /> {w.actualWires}</span>
              </div>
              {wireMode && <p className="muted">{w.wireHelp}</p>}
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
            ) : selectedConnection ? (
              <div className="properties-content">
                <div className="selected-preview"><Share2 size={24} /></div>
                <label>{w.selectedConnection}</label>
                <div className="readonly-field code">{selectedConnection}</div>
                <button className="danger-btn" onClick={deleteSelectedConnection}><Trash2 size={16} /> {w.deleteConnection}</button>
              </div>
            ) : <div className="empty-state">{t.selectItem}<p>{w.noConnection}</p></div>}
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
