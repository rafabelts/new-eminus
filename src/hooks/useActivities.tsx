import { useEffect, useState } from "react";
import { Service } from "../service/Service";
import type { Activity } from "../types";
import { buildAssignmentStatus } from "../const/activity-filter";
import { Storage } from "../service/Storage";

export function useActivities() {
  const [acts, setActs] = useState<Array<Activity>>([]);
  const [selectedId, setSelectedId] = useState<number | string>(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function fetchActs() {
      const storage = new Storage();

      const stored = await storage.getFromStorage("activities");

      let activities: Array<Activity> = [];

      if (stored.activities) {
        activities = JSON.parse(stored.activities);
      } else {
        const service = new Service();
        activities = await service.courseActivities();

        await storage.setToStorage({ activities: JSON.stringify(activities) });
      }

      setActs(activities);
    }

    fetchActs().catch(() => setError("No se pudieron cargar las tareas. Recarga Eminus para intentarlo de nuevo.")).finally(() => setLoading(false));
  }, []);

  const status = buildAssignmentStatus(acts, [
    {
      id: 1,
      label: "Pendientes",
      filter(acts) {
        return acts.filter(
          (act) =>
            new Date(act.fechaTermino).getTime() >= now && act.estadoEntrega < 1,
        );
      },
    },
    {
      id: 3,
      label: "Vencidas",
      filter(acts) {
        return acts.filter((act) => new Date(act.fechaTermino).getTime() < now && act.estadoEntrega < 1);
      },
    },
    {
      id: 2,
      label: "Entregadas",
      filter(acts) {
        return acts.filter((act) => act.estadoEntrega >= 1);
      },
    },
  ]);

  const selectedStatus = status.find((opt) => opt.id === selectedId);

  return { acts, status, setSelectedId, selectedStatus, loading, error, now };
}
