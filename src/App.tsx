import { useMemo, useState } from "react";
import {
  Activity, CircuitBoard, FolderOpen, Gauge, Library, Menu, Plus,
  Save, Settings, Share2, Trash2, Zap, Info, Play, RotateCcw
} from "lucide-react";
import type { CircuitPart, ComponentKind } from "./types";

const palette: { kind: ComponentKind; label: string; symbol: string; value: string }[] = [
  { kind: "source", label: "مصدر جهد DC", symbol: "V", value: "5V" },
  { kind: "resistor", label: "مقاومة", symbol: "R", value: "1kΩ" },
  { kind: "led", label: "صمام LED", symbol: "D", value: "Red" },
  { kind: "ground", label: "أرضي", symbol: "GND", value: "0V" }
];

const initialParts: CircuitPart[] = [
  { id: "p1", kind: "source", x: 90, y: 100, value: "5V" },
  { id: "p2", kind: "resistor", x: 245, y: 100, value: "1kΩ" },
  { id: "p3", kind: "led", x: 395, y: 100, value: "Red" },
  { id: "p4", kind: "ground", x: 395, y: 205, value: "0V" }
];

function App() {
  const [parts, setParts] = useState<CircuitPart[]>(initialParts);
  const [selected, setSelected] = useState<string | null>("p2");
  const [projectName, setProjectName] = useState("دائرة LED تجريبية");
  const [notice, setNotice] = useState("هذه نسخة تأسيسية: محرر الواجهة جاهز، ومحرك المحاكاة سيُضاف في المرحلة الثالثة.");
  const [showLibrary, setShowLibrary] = useState(true);

  const selectedPart = useMemo(() => parts.find(p => p.id === selected) ?? null, [parts, selected]);

  function addPart(kind: ComponentKind) {
    const template = palette.find(p => p.kind === kind)!;
    const part: CircuitPart = {
      id: crypto.randomUUID(),
      kind,
      x: 80 + (parts.length % 4) * 75,
      y: 260 + Math.floor(parts.length / 4) * 65,
      value: template.value
    };
    setParts(current => [...current, part]);
    setSelected(part.id);
    setNotice(`تمت إضافة ${template.label}. هذه المرحلة تحفظ موضع العنصر فقط؛ التوصيل الكهربائي سيأتي في المرحلة الثانية.`);
  }

  function updateValue(value: string) {
    if (!selected) return;
    setParts(current => current.map(p => p.id === selected ? { ...p, value } : p));
  }

  function removeSelected() {
    if (!selected) return;
    setParts(current => current.filter(p => p.id !== selected));
    setSelected(null);
    setNotice("تم حذف العنصر المحدد.");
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
    setNotice("تم تنزيل ملف المشروع بصيغة JSON على جهازك.");
  }

  function loadProject(file?: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!Array.isArray(data.parts)) throw new Error("invalid");
        setParts(data.parts);
        setProjectName(typeof data.projectName === "string" ? data.projectName : "مشروع مستورد");
        setSelected(null);
        setNotice("تم تحميل المشروع بنجاح.");
      } catch {
        setNotice("تعذر فتح الملف. اختر ملف مشروع صادر من PI Electronics Lab.");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><CircuitBoard size={25} /></div>
          <div><strong>PI ELECTRONICS LAB</strong><small>مختبر الإلكترونيات</small></div>
        </div>
        <div className="top-actions">
          <span className="version">نسخة تأسيسية 0.1</span>
          <button className="icon-btn" title="الإعدادات" onClick={() => setNotice("إعدادات التطبيق ستضاف في مرحلة لاحقة.")}><Settings size={18}/></button>
        </div>
      </header>

      <main className="main">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><span className="live-dot"/> مساحة العمل الهندسية</div>
            <h1>مرحباً بك في مختبرك الإلكتروني</h1>
            <p>أنشئ الدوائر، جهّز المكونات، ثم انتقل إلى المحاكاة والتحليل.</p>
          </div>
          <div className="welcome-icon"><Zap size={32}/></div>
        </section>

        <section className="workspace">
          <aside className={`library-panel ${showLibrary ? "open" : "closed"}`}>
            <div className="panel-heading">
              <div><Library size={18}/><strong>مكتبة المكونات</strong></div>
              <button className="text-icon" onClick={() => setShowLibrary(v => !v)}><Menu size={18}/></button>
            </div>
            <p className="muted">اختر مكوناً لإضافته إلى مساحة الرسم.</p>
            <div className="component-list">
              {palette.map(item => (
                <button className="component-card" key={item.kind} onClick={() => addPart(item.kind)}>
                  <span className={`component-symbol ${item.kind}`}>{item.symbol}</span>
                  <span><b>{item.label}</b><small>{item.value}</small></span>
                  <Plus size={16}/>
                </button>
              ))}
            </div>
            <div className="library-note"><Info size={16}/><span>سنضيف مكتبة موسعة وبيانات فنية لكل مكون لاحقاً.</span></div>
          </aside>

          <section className="editor-panel">
            <div className="editor-toolbar">
              <div className="project-title">
                <span className="file-icon"><FolderOpen size={17}/></span>
                <input aria-label="اسم المشروع" value={projectName} onChange={e => setProjectName(e.target.value)} />
              </div>
              <div className="toolbar-actions">
                <button className="tool-btn" onClick={saveProject}><Save size={16}/> حفظ</button>
                <label className="tool-btn upload-btn"><FolderOpen size={16}/> فتح
                  <input type="file" accept="application/json,.json" onChange={e => loadProject(e.target.files?.[0])}/>
                </label>
                <button className="tool-btn simulate" onClick={() => setNotice("المحاكاة غير مفعلة في المرحلة الأولى. سنربط محرك SPICE بعد اكتمال محرر التوصيلات.")}><Play size={15}/> محاكاة</button>
              </div>
            </div>

            <div className="canvas-wrap">
              <div className="canvas-caption"><span>مساحة التصميم</span><span>{parts.length} مكونات</span></div>
              <svg className="circuit-canvas" viewBox="0 0 520 350" role="img" aria-label="مساحة رسم الدائرة الإلكترونية">
                <defs>
                  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.2" fill="#cbd5e1"/>
                  </pattern>
                </defs>
                <rect width="520" height="350" fill="url(#dots)"/>
                <path d="M90 100 H245 M245 100 H395 M395 100 V205" stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 5" fill="none"/>
                {parts.map(part => {
                  const isSelected = selected === part.id;
                  const color = part.kind === "source" ? "#2563eb" : part.kind === "resistor" ? "#a16207" : part.kind === "led" ? "#dc2626" : "#475569";
                  return (
                    <g key={part.id} transform={`translate(${part.x},${part.y})`} onClick={() => setSelected(part.id)} className="svg-part">
                      {isSelected && <circle r="29" fill="#dbeafe" stroke="#2563eb" strokeDasharray="3 3"/>}
                      {part.kind === "resistor" && <><path d="M-25 0 H-13 L-8 -9 L0 9 L8 -9 L13 0 H25" stroke={color} strokeWidth="3" fill="none"/><text y="30" textAnchor="middle" className="svg-label">{part.value}</text></>}
                      {part.kind === "source" && <><circle r="19" fill="white" stroke={color} strokeWidth="2.5"/><path d="M-8 0 H8 M0 -8 V8" stroke={color} strokeWidth="2"/><text y="32" textAnchor="middle" className="svg-label">{part.value}</text></>}
                      {part.kind === "led" && <><path d="M-18 -12 L4 0 L-18 12 Z" fill="#fecaca" stroke={color} strokeWidth="2"/><path d="M5 -14 V14 M10 -17 L18 -25 M14 -8 L22 -16" stroke={color} strokeWidth="2" fill="none"/><text y="34" textAnchor="middle" className="svg-label">{part.value}</text></>}
                      {part.kind === "ground" && <><path d="M0 -14 V0 M-16 0 H16 M-11 7 H11 M-5 14 H5" stroke={color} strokeWidth="2.5" fill="none"/><text y="31" textAnchor="middle" className="svg-label">GND</text></>}
                    </g>
                  );
                })}
              </svg>
              <div className="canvas-legend"><span><i className="legend-dot selected"/> العنصر المحدد</span><span><i className="legend-line"/> خطوط إرشادية وليست توصيلات فعلية</span></div>
            </div>

            <div className="status-strip"><Activity size={16}/><span>{notice}</span></div>
          </section>

          <aside className="properties-panel">
            <div className="panel-heading"><div><Settings size={18}/><strong>خصائص العنصر</strong></div></div>
            {selectedPart ? (
              <div className="properties-content">
                <div className="selected-preview">{palette.find(p => p.kind === selectedPart.kind)?.symbol}</div>
                <label>نوع المكون</label>
                <div className="readonly-field">{palette.find(p => p.kind === selectedPart.kind)?.label}</div>
                <label htmlFor="part-value">القيمة / الوصف</label>
                <input id="part-value" className="value-input" value={selectedPart.value} onChange={e => updateValue(e.target.value)}/>
                <label>معرّف العنصر</label>
                <div className="readonly-field code">{selectedPart.id}</div>
                <button className="danger-btn" onClick={removeSelected}><Trash2 size={16}/> حذف العنصر</button>
              </div>
            ) : <div className="empty-state">اختر عنصراً من مساحة التصميم لعرض خصائصه.</div>}
          </aside>
        </section>

        <section className="bottom-grid">
          <div className="info-card"><div className="info-icon"><Gauge size={20}/></div><div><b>المحاكاة الهندسية</b><p>سيتم دمج محرك SPICE في مرحلة المحاكاة، مع نتائج جهد وتيار حقيقية.</p></div></div>
          <div className="info-card"><div className="info-icon"><Share2 size={20}/></div><div><b>ملفات قابلة للنقل</b><p>يمكنك حفظ المشروع كملف JSON وفتحه لاحقاً من جهاز آخر.</p></div></div>
        </section>
        <footer>PI ELECTRONICS LAB <span>•</span> مشروع قيد التطوير <span>•</span> لا تستخدم هذه النسخة للتحقق من سلامة دائرة فعلية.</footer>
      </main>
    </div>
  );
}

export default App;