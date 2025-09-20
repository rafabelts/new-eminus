import type { Activity } from "../types";

export const mapActivities = async (activities: Array<Activity>) => {
  return Promise.all(
    activities.map(async (act: Activity) => {
      return {
        idCurso: act.idCurso,
        idActividad: act.idActividad,
        titulo: act.titulo,
        valor: act.valor,
        descripcion: act.descripcion,
        fechaTermino: act.fechaTermino,
        estadoEntrega: act.estadoEntrega,
      };
    }),
  );
};
