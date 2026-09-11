import { useState } from "react";
import { CalendarDays, CheckCheck, Search, Settings, SlidersHorizontal } from "lucide-react";
import "./assets/App.css";
import { Card } from "./components/Card";
import { useActivities } from "./hooks/useActivities";

function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-MX");
}

export default function App() {
  const { status, setSelectedId, selectedStatus, loading, error, now } = useActivities();
  const [query, setQuery] = useState("");
  const [weekOnly, setWeekOnly] = useState(false);
  const [compact, setCompact] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const pending = status.find((item) => item.id === 1)?.tasks ?? [];
  const upcoming = pending.filter((task) => new Date(task.fechaTermino).getTime() <= now + 7 * 86400000);
  const overdue = status.find((item) => item.id === 3)?.tasks ?? [];
  const normalizedQuery = normalizeSearchText(query.trim());
  const tasks = (selectedStatus?.tasks ?? []).filter((task) => {
    const deadline = new Date(task.fechaTermino).getTime();
    return normalizeSearchText(`${task.titulo} ${task.course ?? ""}`).includes(normalizedQuery)
      && (!weekOnly || (deadline >= now && deadline <= now + 7 * 86400000));
  }).sort((a, b) => selectedStatus?.id === 1
    ? new Date(a.fechaTermino).getTime() - new Date(b.fechaTermino).getTime()
    : new Date(b.fechaTermino).getTime() - new Date(a.fechaTermino).getTime());

  return (
    <section className={`main-div${compact ? " is-compact" : ""}`} aria-label="Tus pendientes">
      <header className="planner-header">
        <div className="planner-heading-row">
          <h1 className="planner-eyebrow"><CalendarDays size={14} aria-hidden="true" /> TUS PENDIENTES</h1>
          <button type="button" className="task-settings-icon" aria-label="Opciones de visualización" title="Opciones de visualización" aria-expanded={settingsOpen} aria-controls="planner-settings" onClick={() => setSettingsOpen(!settingsOpen)}><Settings size={20} strokeWidth={1.75} aria-hidden="true" /></button>
        </div>
        <div className="planner-summary" aria-label="Resumen de tareas">
          <button type="button" aria-pressed={selectedStatus?.id === 1 && !weekOnly} onClick={() => { setSelectedId(1); setWeekOnly(false); setQuery(""); }}><strong>{loading ? "—" : pending.length}</strong><span>Pendientes</span></button>
          <button type="button" aria-pressed={selectedStatus?.id === 1 && weekOnly} onClick={() => { setSelectedId(1); setWeekOnly(true); setQuery(""); }}><strong>{loading ? "—" : upcoming.length}</strong><span>En 7 días</span></button>
          <button type="button" aria-pressed={selectedStatus?.id === 3} onClick={() => { setSelectedId(3); setWeekOnly(false); setQuery(""); }}><strong className={overdue.length ? "overdue-count" : ""}>{loading ? "—" : overdue.length}</strong><span>Vencidas</span></button>
        </div>
      </header>
      <div className="planner-controls">
        <label className="planner-search"><Search size={16} aria-hidden="true" /><input type="search" aria-label="Buscar tarea o materia" placeholder="Buscar tarea o materia…" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        {settingsOpen && <div id="planner-settings" className="planner-settings"><SlidersHorizontal size={16} aria-hidden="true" /><label><input type="checkbox" checked={compact} onChange={(event) => setCompact(event.target.checked)} /> Vista compacta</label></div>}
        {selectedStatus?.id === 1 && <div className="planner-period"><button type="button" aria-pressed={!weekOnly} onClick={() => setWeekOnly(false)}>Todas</button><button type="button" aria-pressed={weekOnly} onClick={() => setWeekOnly(true)}>Próximos 7 días</button></div>}
      </div>
      <div className="container" aria-busy={loading}>
        {loading ? <p className="planner-empty" role="status">Cargando tus pendientes…</p> : error ? <p className="planner-empty" role="alert">{error}</p> : tasks.length ? <>
          {tasks.map((task) => <Card key={`${task.idCurso}-${task.idActividad}`} {...task} />)}
        </> : <div className="planner-empty" role="status"><CheckCheck size={28} aria-hidden="true" /><strong>{query || weekOnly ? "Sin coincidencias" : "Todo despejado por aquí"}</strong><p>{query || weekOnly ? "Prueba otra búsqueda o amplía el periodo." : "No hay tareas en este estado."}</p>{(query || weekOnly) && <button type="button" onClick={() => { setQuery(""); setWeekOnly(false); }}>Limpiar filtros</button>}</div>}
      </div>
    </section>
  );
}
