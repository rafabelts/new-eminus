import type { Activity } from "../types";

type StatusOption = {
  id: number | string;
  label: string;
  filter: (tasks: Array<Activity>) => Array<Activity>;
};

export function buildAssignmentStatus(
  tasks: Array<Activity>,
  options: Array<StatusOption>,
) {
  return options.map((opt) => {
    const filtered = opt.filter(tasks);
    return {
      id: opt.id,
      label: `${opt.label}: ${filtered.length}`,
      tasks: filtered,
    };
  });
}
