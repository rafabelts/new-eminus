/*export type Homework = {
  educativeExperience: string;
  activityTitle: string;
  valor: number;
  dueDate: string;
};*/

/*
 *   {
        "idTipoEquipo": null,
        "tipoEquipo": null,
        "fechaEstatusEpoch": 1757612868,
        "fechaInicioEpoch": 1757610000,
        "fechaProgramadoEpoch": null,
        "fechaTerminoEpoch": 1757963700,
        "fechaProrrogaEpoch": null,
        "estadoAct": 2,
        "calificacion": null,
        "fechaRevision": null,
        "fechaRevisionEpoch": null,
        "estadoEntrega": null,
        "estado": null,
        "fechaEntrega": null,
        "fechaEntregaEpoch": null,
        "archivosActsConTamano": [],
        "integrantes": [],
        "archivosFroala": null,
        "idActividad": 676603,
        "descripcion": "<p><strong>Descripci&oacute;n:</strong></p><ul><li>Considera el programa de &quot;<strong>Calcular tarifa de env&iacute;o</strong>&quot;.</li><li>Solicita a tres compa&ntilde;eros del grupo que te compartan los enlaces de sus programas.</li><li>Ejecuta todos los casos de prueba que dise&ntilde;aste para verificar el correcto funcionamiento del programa.</li><li>Registra el resultado obtenido por cada programa.</li><li>Si detectas un defecto, redacta un reporte corto: caso ID, pasos, esperado, obtenido, URL, evidencia (captura o copia de salida), hip&oacute;tesis de causa.</li><li>Comparte el reporte que corresponda con tus compa&ntilde;eros.</li><li>Utiliza la plantilla institucional.</li></ul><p style=\"margin-top: 0px;margin-bottom: 1rem;color: rgb(0, 0, 0);font-family: Roboto;font-size: 14px;font-style: normal;font-weight: 300;text-align: left;background-color: rgb(255, 255, 255);\"><strong style=\"font-weight: 700;\">Formato:</strong></p><ul style=\"margin-top: 0px;margin-bottom: 1rem;color: rgb(0, 0, 0);font-family: Roboto;font-size: 14px;font-style: normal;font-weight: 300;text-align: left;background-color: rgb(255, 255, 255);\"><li>Archivo PDF</li></ul><p style=\"margin-top: 0px;margin-bottom: 1rem;color: rgb(0, 0, 0);font-family: Roboto;font-size: 14px;font-style: normal;font-weight: 300;text-align: left;background-color: rgb(255, 255, 255);\"><strong style=\"font-weight: 700;\">Nomenclatura de los archivos:</strong></p><ul style=\"margin-top: 0px;margin-bottom: 1rem;color: rgb(0, 0, 0);font-family: Roboto;font-size: 14px;font-style: normal;font-weight: 300;text-align: left;background-color: rgb(255, 255, 255);\"><li>MATR&Iacute;CULA_ACTIVIDAD_##.pdf<ul style=\"margin-top: 0px;margin-bottom: 0px;\"><li>Ejemplo: S24013355_ACTIVIDAD_01.pdf</li></ul></li></ul><p style=\"margin-top: 0px;margin-bottom: 1rem;color: rgb(0, 0, 0);font-family: Roboto;font-size: 14px;font-style: normal;font-weight: 300;text-align: left;background-color: rgb(255, 255, 255);\"><strong style=\"font-weight: 700;\">Puntos a considerar:</strong></p><table style=\"color: rgb(0, 0, 0);font-family: Roboto;font-size: 14px;font-style: normal;font-weight: 300;text-align: left;background-color: rgb(255, 255, 255);width: 100%;margin-right: 554.688px;\"><tbody><tr><td style=\"width: 540.469px;\"><strong style=\"font-weight: 700;\">Nomenclatura del archivo incorrecta.</strong><br></td><td style=\"width: 193.828px;\">Resta 2 punto del total.<br></td></tr><tr><td style=\"width: 540.469px;\"><strong style=\"font-weight: 700;\">Formado de archivo diferente al solicitado</strong><br></td><td style=\"width: 193.828px;\">Resta 2 punto del total.<br></td></tr><tr><td style=\"width: 540.469px;\"><strong style=\"font-weight: 700;\">No cargar el archivo solicitado en EMINUS</strong><br></td><td style=\"width: 193.828px;\">Se asginan 0 pts.<br></td></tr><tr><td style=\"width: 540.469px;\"><strong style=\"font-weight: 700;\">Actividad duplicada o repetida.</strong><br></td><td style=\"width: 193.828px;\">Se asginan 0 pts.<br></td></tr><tr><td style=\"width: 540.469px;\"><strong style=\"font-weight: 700;\">Archivo PDF de la actividad da&ntilde;ado o sin poderse visualizar el contenido.</strong><br></td><td style=\"width: 193.828px;\">Se asginan 0 pts.<br></td></tr></tbody></table>",
        "titulo": "09 - Caso práctico - Evaluación de programas",
        "fechaEstatus": "2025-09-11T11:47:48.77",
        "fechaInicio": "2025-09-11T11:00:00",
        "fechaTermino": "2025-09-15T13:15:00",
        "fechaProgramado": null,
        "fechaProrroga": null,
        "idActividadPre": null,
        "idCurso": 101783,
        "idTipoEvaluacion": 2,
        "idUnidad": 0,
        "valor": 10.0,
        "pegarTexto": 0,
        "unidad": null,
        "actividadPre": null,
        "tieneAdjuntos": 0,
        "idEstado": null,
        "actividadPreCompleta": null,
        "idEquipo": null,
        "porEquipos": 0,
        "nombreEquipo": null,
        "idRubrica": null,
        "nombreRubrica": null,
        "idRubricaUtilizada": null,
        "visible": 1
    }
 * */

export type Activity = {
  idCurso: number;
  idActividad: number;
  titulo: string;
  valor: number;
  descripcion: string;
  fechaTermino: string;
  course?: string;
  estadoEntrega: number;
};
