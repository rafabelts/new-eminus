import { useState } from "react";
import type { Activity } from "../types";
import "../assets/Card.css";
import { navigateToActivity } from "@utils/navigate-to-activity";

export function Card(cardInfo: Activity) {
  const [isVisible, setVisualization] = useState(false);

  const diffMs =
    new Date(cardInfo.fechaTermino).getTime() - new Date().getTime();

  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  return (
    <div className="card">
      <div
        style={{
          cursor: "pointer",
        }}
        onClick={() =>
          navigateToActivity(cardInfo.idCurso, cardInfo.idActividad)
        }
      >
        <h1
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            color: "#183b78",
            margin: 0,
          }}
        >
          {cardInfo.titulo}
        </h1>
        <p style={{ margin: "5px 0", fontStyle: "italic" }}>
          {cardInfo.course ?? ""}
        </p>
        <p style={{ marginTop: "5px", fontSize: "12px" }}>
          Valor: {cardInfo.valor}
        </p>

        <p
          style={{
            marginTop: "2px",
            marginBottom: "20px",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          {new Date(cardInfo.fechaTermino).toLocaleDateString("es-MX", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        <p
          className="button"
          onClick={(e) => {
            e.stopPropagation();
            setVisualization(!isVisible);
          }}
        >
          Ver descripción
        </p>

        {isVisible && (
          <div>
            <hr style={{ margin: "8px 0" }} />
            <div dangerouslySetInnerHTML={{ __html: cardInfo.descripcion }} />
          </div>
        )}
      </div>

      <hr style={{ margin: "8px 0" }} />

      <p style={{ margin: 0, textAlign: "right" }}>
        {diffDays > 0 ? `${diffDays} días restantes` : "Actividad vencida"}
      </p>
    </div>
  );
}
