import test from "node:test";
import assert from "node:assert/strict";
import { createDemoWorkspace } from "../src/lib/demo-workspace.ts";
import {
  projectMetrics,
  workspaceSchema,
  transitionError,
} from "../src/lib/domain.ts";

test("novos exemplos acompanham a data e continuam sendo um backup válido", () => {
  const first = createDemoWorkspace(new Date(2026, 11, 14));
  const next = createDemoWorkspace(new Date(2026, 11, 15));
  assert.ok(workspaceSchema.safeParse(first).success);
  assert.equal(
    Date.parse(next.tasks[0].due) - Date.parse(first.tasks[0].due),
    86400000,
  );
  assert.deepEqual(createDemoWorkspace(new Date(2026, 11, 14)), first);
});
test("saúde considera atrasos, sem penalizar entregas concluídas", () => {
  const task = createDemoWorkspace(new Date(2026, 11, 14)).tasks[0];
  const due = { ...task, column: "todo" as const, due: "2026-12-13" };
  const late = projectMetrics([due], "2026-12-14");
  const future = projectMetrics([{ ...due, due: "2026-12-15" }], "2026-12-14");
  assert.equal(late.overdue, 1);
  assert.ok(late.health < future.health);
  assert.equal(
    projectMetrics([{ ...due, column: "done" }], "2026-12-14").overdue,
    0,
  );
});
test("backup rejeita IDs duplicados, tarefas órfãs e datas impossíveis", () => {
  const data = createDemoWorkspace(new Date(2026, 11, 14));
  assert.equal(
    workspaceSchema.safeParse({
      ...data,
      tasks: [...data.tasks, data.tasks[0]],
    }).success,
    false,
  );
  assert.equal(
    workspaceSchema.safeParse({
      ...data,
      tasks: [{ ...data.tasks[0], projectId: "missing" }],
    }).success,
    false,
  );
  assert.equal(
    workspaceSchema.safeParse({
      ...data,
      tasks: [{ ...data.tasks[0], due: "2026-02-30" }],
    }).success,
    false,
  );
});
test("matriz local: júnior envia à revisão, liderança aprova e dependência bloqueia avanço", () => {
  const seed = createDemoWorkspace(new Date(2026, 11, 14));
  const task = {
    ...seed.tasks[0],
    owner: "cr",
    column: "doing" as const,
    blockedBy: null,
  };
  assert.equal(transitionError("junior", task, "review", [task]), null);
  assert.ok(transitionError("junior", task, "done", [task]));
  assert.ok(
    transitionError("junior", { ...task, owner: "mc" }, "review", [task]),
  );
  for (const role of ["lead", "admin"] as const)
    assert.equal(transitionError(role, task, "done", [task]), null);
  const dependency = { ...task, id: task.id + 1000, column: "todo" as const };
  const blocked = { ...task, blockedBy: dependency.id };
  assert.ok(transitionError("lead", blocked, "done", [blocked, dependency]));
  assert.equal(
    transitionError("lead", blocked, "done", [
      blocked,
      { ...dependency, column: "done" },
    ]),
    null,
  );
});
