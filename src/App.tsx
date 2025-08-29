import "./assets/App.css";

export default function App() {
  return (
    <div
      style={{
        flex: "0.72em",
        marginTop: "12px",
        borderRadius: "8px",
        height: "100%",
      }}
    >
      <div className="header">
        <h1
          style={{
            display: "flex",
            justifyContent: "center",
            fontSize: "30px",
          }}
        >
          Tareas pendientes
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "18px" }}>Todas las materias</div>
        </div>
      </div>

      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            fontSize: "18px",
          }}
        >
          Tareas
        </div>
      </div>
    </div>
  );
}

/*
extension-root .container {
  flex: 0.72em;

  margin-top: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  height: 100%;

  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
}
*/
