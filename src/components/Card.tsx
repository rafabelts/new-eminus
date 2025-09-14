import type { Homework } from "../types";

export function Card(cardInfo: Homework) {
  return (
    <div
      style={{
        boxShadow: "rgba(0, 0, 0, 0.18) 0px 2px 4px",
        borderRadius: "20px",
        borderLeft: "4px solid green",
        padding: "20px",
      }}
    >
      <h1
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          color: "#183b78",
          margin: 0,
        }}
      >
        {cardInfo.activityTitle}
      </h1>
      <p style={{ margin: "5px 0", fontStyle: "italic" }}>
        {cardInfo.educativeExperience}
      </p>
      <p style={{ margin: "5px", fontSize: "10px" }}>Valor: {cardInfo.valor}</p>

      <p
        style={{
          margin: "10px 0",

          fontWeight: "bold",
        }}
      >
        {new Date(cardInfo.dueDate).toLocaleDateString("es-MX", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      <hr style={{ margin: "8px 0" }} />

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          margin: "10px 0",
        }}
      >
        <p style={{ margin: 0 }}>10 días restantes</p>
        <p style={{ margin: 0, color: "blue", cursor: "pointer" }}>
          Ver descripción
        </p>
      </div>
    </div>
  );
}
