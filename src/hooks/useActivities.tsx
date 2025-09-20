import { useEffect, useState } from "react";
import { Service } from "../service/Service";
import type { Activity } from "../types";
import { buildAssignmentStatus } from "../const/activity-filter";
import { Storage } from "../service/Storage";

export function useActivities() {
  const [acts, setActs] = useState<Array<Activity>>([]);
  const [selectedId, setSelectedId] = useState<number | string>(1);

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
      console.log(`stored ${stored.activities}`);
    }

    fetchActs();
  }, []);

  const status = buildAssignmentStatus(acts, [
    {
      id: 1,
      label: "Pendientes",
      filter(acts) {
        return acts.filter(
          (act) =>
            new Date(act.fechaTermino) >= new Date() && act.estadoEntrega < 1,
        );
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

  return { acts, status, setSelectedId, selectedStatus };
}
