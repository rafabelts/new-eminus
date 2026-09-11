import { useId, useState } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown, Clock3 } from "lucide-react";
import type { Activity } from "../types";
import "../assets/Card.css";
import { navigateToActivity } from "@utils/navigate-to-activity";
import { useTimeLeft } from "../hooks/useTimeLeft";

export function Card(cardInfo: Activity) {
  const [isVisible, setVisualization] = useState(false);
  const descriptionId = useId();
  const { showTimeLeft, statusStyle } = useTimeLeft(cardInfo.fechaTermino);
  const submitted = cardInfo.estadoEntrega >= 1;
  const deadline = new Date(cardInfo.fechaTermino);
  return (
    <article className="planner-card">
      <div className="task-card-top"><span className={`task-deadline ${submitted ? "submitted" : statusStyle}`}><Clock3 size={12} aria-hidden="true" />{submitted ? "Entregada" : showTimeLeft}</span><span className="task-points">{cardInfo.valor} pts</span></div>
      <p className="task-course">{cardInfo.course || "Materia sin nombre"}</p>
      <h2><button type="button" onClick={() => navigateToActivity(cardInfo.idCurso, cardInfo.idActividad)}>{cardInfo.titulo}</button></h2>
      <p className="task-date"><CalendarDays size={14} aria-hidden="true" /><time dateTime={cardInfo.fechaTermino}>{Number.isNaN(deadline.getTime()) ? "Fecha no disponible" : deadline.toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</time></p>
      <div className="task-actions"><button type="button" className="task-description-toggle" aria-expanded={isVisible} aria-controls={descriptionId} onClick={() => setVisualization(!isVisible)}>{isVisible ? "Ocultar detalles" : "Ver detalles"}<ChevronDown size={14} aria-hidden="true" /></button><button type="button" className="task-open" onClick={() => navigateToActivity(cardInfo.idCurso, cardInfo.idActividad)}>Abrir tarea<ArrowUpRight size={14} aria-hidden="true" /></button></div>
      {isVisible && <div id={descriptionId} className="task-description" dangerouslySetInnerHTML={{ __html: cardInfo.descripcion }} />}
    </article>
  );
}
