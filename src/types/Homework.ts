export type Homework = {
  educativeExperience: string;
  activityTitle: string;
  valor: number;
  dueDate: string;
};

export type Activity = {
  idCurso: number;
  idActividad: number;
  fechaEntrega: string;
  titulo: string;
  fechaInicio: string;
  fechaTermino: string;
  course?: string;
};
