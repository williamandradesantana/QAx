import { APIRequestContext, expect } from "@playwright/test";
import { TaskModel } from "../fixtures/task.model";

const BASE_API = process.env.BASE_API ?? "";

export async function deleteTaskByHelper(
  taskName: string,
  request: APIRequestContext,
) {
  await request.delete(`${BASE_API}/helper/tasks/${taskName}`);
}

export async function createTask(
  task: TaskModel,
  request: APIRequestContext,
): Promise<void> {
  const response = await request.post(`${BASE_API}/tasks`, {
    data: task,
    headers: { "Content-Type": "application/json" },
  });
  expect(response.ok()).toBeTruthy();
}
