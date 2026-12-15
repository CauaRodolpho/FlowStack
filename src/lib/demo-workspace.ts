import {
  initialProjects,
  initialTasks,
  initialTeamMembers,
} from "../data/demo-data.ts";
import { localDate, normalizeWorkspace } from "./domain.ts";

export function createDemoWorkspace(today = new Date()) {
  const data = normalizeWorkspace({
    tasks: initialTasks,
    projects: initialProjects,
    teamMembers: initialTeamMembers,
    activeProjectId: "ecommerce",
  });
  const anchor = Date.UTC(2026, 8, 28);
  const date = new Date(`${localDate(today)}T12:00:00Z`);
  const shift = (iso: string) => {
    const delta = Math.round(
      (Date.parse(`${iso}T12:00:00Z`) - (anchor + 12 * 3600000)) / 86400000,
    );
    return new Date(date.getTime() + delta * 86400000)
      .toISOString()
      .slice(0, 10);
  };
  return {
    ...data,
    tasks: data.tasks.map((task) => ({
      ...task,
      due: shift(task.due),
      ...(task.completedAt ? { completedAt: shift(task.completedAt) } : {}),
    })),
    projects: data.projects.map((project) => ({
      ...project,
      due: shift(project.due),
    })),
  };
}
