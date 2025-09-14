import { type Activity } from "../types/Homework";

export const mapActivities = async (activities: Array<Activity>) => {
  return Promise.all(
    activities.map(async (act: Activity) => {
      return {
        idCurso: act.idCurso,
        idActividad: act.idActividad,
        fechaEntrega: act.fechaEntrega,
        titulo: act.titulo,
        fechaInicio: act.fechaInicio,
        fechaTermino: act.fechaTermino,
      };
    }),
  );
};
