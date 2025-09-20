import "./assets/App.css";
import { Card } from "./components/Card";
import { Combobox } from "./components/Combobox";
import { customButtonStyle } from "./const/activity-combo-style";
import { useActivities } from "./hooks/useActivities";

export default function App() {
  const { acts, status, setSelectedId, selectedStatus } = useActivities();

  return (
    <div className="main-div">
      <div className="header">
        <h1 className="header-title">Tareas pendientes</h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            fontSize: "18px",
          }}
        >
          Todas las materias
        </div>
      </div>

      <div className="container">
        <div className="combos-row">
          {status && selectedStatus && setSelectedId ? (
            <Combobox
              options={status}
              value={selectedStatus}
              onChange={(newValue) => {
                if (newValue) setSelectedId(newValue.id);
              }}
              style={customButtonStyle}
            />
          ) : (
            <div>Cargando...</div>
          )}

          <div
            style={{
              textAlign: "center",
              fontSize: "18px",
            }}
          >
            Tareas
          </div>
        </div>

        {acts && selectedStatus ? (
          selectedStatus.tasks.map((task) => (
            <Card key={task.idActividad} {...task} />
          ))
        ) : (
          <div>No hay tareas</div>
        )}
      </div>
    </div>
  );
}
