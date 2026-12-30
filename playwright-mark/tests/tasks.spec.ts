import { expect, test } from "@playwright/test";
import { TaskModel } from "./fixtures/task.model";
import { createTask, deleteTaskByHelper } from "./support/helpers";
import { TasksPage } from "./support/pages/tasks";

import data from "./fixtures/tasks.json";

const baseUrl = "http://localhost:8080";

test("deve poder cadastrar uma nova tarefa", async ({ page, request }) => {
  const task = data.success as TaskModel;

  await deleteTaskByHelper(task.name, request);

  const tasksPage: TasksPage = new TasksPage(page);
  await tasksPage.go(baseUrl);
  await tasksPage.create(task);

  await tasksPage.shouldHaveText(task.name);
});

test("Test: there should not be a duplicate task", async ({
  page,
  request,
}) => {
  const task = data.duplicate as TaskModel;

  await deleteTaskByHelper(task.name, request);
  await createTask(task, request);

  const tasksPage: TasksPage = new TasksPage(page);
  await tasksPage.go(baseUrl);
  await tasksPage.create(task);

  await tasksPage.alertHaveText("Task already exists!");
});

test("Test: when task name is blank cannot be registred", async ({ page }) => {
  const task = data.required as TaskModel;

  const tasksPage: TasksPage = new TasksPage(page);
  await tasksPage.go(baseUrl);
  await tasksPage.create(task);

  const validationMessage = await tasksPage.inputTaskName.evaluate(
    (element) => (element as HTMLInputElement).validationMessage,
  );
  expect(validationMessage).toEqual("This is a required field");
});
