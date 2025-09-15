import { useEffect, useState } from "react";
import "./assets/App.css";
import { Services } from "./services/Services";
import type { Activity } from "./types";
import { Card } from "./components/Card";

export default function App() {
  const [acts, setActs] = useState<Array<Activity>>();

  useEffect(() => {
    async function fetchActs() {
      const activities = new Services();
      setActs(await activities.courseActivities());

      console.log(acts);
    }

    fetchActs();
  }, []);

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

        {acts ? (
          acts
            .filter((act) => new Date(act.fechaTermino) > new Date())
            .map((act) => <Card key={act.idActividad} {...act} />)
        ) : (
          <p>No hay tareas</p>
        )}
      </div>
    </div>
  );
}
