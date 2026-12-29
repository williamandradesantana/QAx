import { APIRequestContext, expect } from "@playwright/test";
import { TaskModel } from "../fixtures/task.model";

export async function deleteTaskByHelper(
  taskName: string,
  request: APIRequestContext,
) {
  await request.delete(`http://localhost:3333/helper/tasks/${taskName}`);
}

export async function createTask(
  task: TaskModel,
  request: APIRequestContext,
): Promise<void> {
  const response = await request.post("http://localhost:3333/tasks", {
    data: task,
    headers: { "Content-Type": "application/json" },
  });
  expect(response.ok()).toBeTruthy();
}
