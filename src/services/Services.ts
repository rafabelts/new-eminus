import { ACTIVITIES_PATH, COURSES_PATH } from "@utils/const";
import type { Course } from "../types/Course";
import type { Activity } from "../types/Homework";
import { mapActivities } from "@utils/map-activities";

export class Services {
  private token: string | null;

  constructor() {
    this.token = localStorage.getItem("accessToken");
  }

  async courseActivities() {
    try {
      const courses = await this.getCourses();

      const activities: Array<Activity> = [];

      for (const course of courses) {
        const courseActivity = await this.getActivities(course.curso.idCurso);

        const activityWithCourse = courseActivity.map((activity) => ({
          ...activity,
          course: course.curso.nombre,
        }));

        activities.push(...activityWithCourse);
      }

      return activities.sort(
        (a, b) =>
          new Date(a.fechaTermino).getTime() -
          new Date(b.fechaTermino).getTime(),
      );
    } catch (error) {
      console.log(`Failed matching activities with its course ${error}`);
      return [];
    }
  }

  private async getActivities(courseId: number) {
    try {
      const activities = await this.baseRequest<Activity>(
        `${ACTIVITIES_PATH}/${courseId}`,
      );

      if (!activities || activities.length == 0) {
        return [];
      }

      /*     const dueAssignments: Array<Activity> = activities.filter((activity) => {
        return new Date(activity.fechaTermino) > new Date();
      }); */

      return mapActivities(activities);
    } catch (error) {
      console.log(`Failed fetching activities ${error}`);
      return [];
    }
  }

  private async getCourses() {
    try {
      const courses = await this.baseRequest<Course>(COURSES_PATH);

      if (!courses || courses.length == 0) {
        return [];
      }

      const currentCourses = courses.filter(
        (course) =>
          new Date(course.curso.fechaTermino) > new Date() &&
          course.curso.archivado == 0,
      );

      return currentCourses;
    } catch (error) {
      console.log(`Failed fetching courses ${error}`);
      return [];
    }
  }

  private async baseRequest<T>(path: string): Promise<Array<T> | null> {
    const apiResponse = await fetch(`https://eminus.uv.mx/${path}`, {
      headers: {
        authorization: `Bearer ${this.token}`,
      },
      method: "GET",
    });

    const rawText = await apiResponse.text();

    if (!rawText.trim()) {
      throw new Error("No data found");
    }

    return JSON.parse(rawText) as Array<T>;
  }
}
