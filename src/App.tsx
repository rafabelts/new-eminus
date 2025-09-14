import { useEffect, useState } from "react";
import "./assets/App.css";
import { Card } from "./components/Card";
import { Services } from "./services/Services";
import type { Homework } from "./types";
import type { Activity } from "./types/Homework";

export default function App() {
  const [acts, setActs] = useState<Array<Activity>>();

  useEffect(() => {
    async function fetchActs() {
      const activities = new Services();
      setActs(await activities.courseActivities());
    }

    fetchActs();
  }, []);

  const dues: Array<Homework> = [
    {
      activityTitle: "Principios",
      educativeExperience: "Pruebas",
      valor: 10,
      dueDate: "2025-09-14T15:36:39.674Z",
    },
  ];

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

        {dues.map((due) => (
          <Card {...due} />
        ))}
      </div>
    </div>
  );
}
