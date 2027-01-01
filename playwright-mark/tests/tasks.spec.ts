import { expect, test } from "@playwright/test";
import { TaskModel } from "./fixtures/task.model";
import { createTask, deleteTaskByHelper } from "./support/helpers";
import { TasksPage } from "./support/pages/tasks";

import data from "./fixtures/tasks.json";

const baseUrl = "http://localhost:8080";

test.describe("Register", () => {
  test("Test: when a task is valid, it can be created", async ({
    page,
    request,
  }) => {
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

  test("Test: when task name is blank cannot be registred", async ({
    page,
  }) => {
    const task = data.required as TaskModel;

    const tasksPage: TasksPage = new TasksPage(page);
    await tasksPage.go(baseUrl);
    await tasksPage.create(task);

    const validationMessage = await tasksPage.inputTaskName.evaluate(
      (element) => (element as HTMLInputElement).validationMessage,
    );
    expect(validationMessage).toEqual("This is a required field");
  });
});

test.describe("Update", () => {
  test("Test: when a task is created, it can be completed", async ({
    page,
    request,
  }) => {
    const task = data.update as TaskModel;

    await deleteTaskByHelper(task.name, request);
    await createTask(task, request);

    const tasksPage: TasksPage = new TasksPage(page);
    await tasksPage.go(baseUrl);
    await tasksPage.toggle(task.name);
    await tasksPage.shouldBeDone(task.name);
  });
});

test.describe("Delete", () => {
  test("Test: Test: when a task is created, it can be deleted", async ({
    page,
    request,
  }) => {
    const task = data.delete as TaskModel;
    await deleteTaskByHelper(task.name, request);
    await createTask(task, request);

    const tasksPage: TasksPage = new TasksPage(page);
    await tasksPage.go(baseUrl);
    await tasksPage.remove(task.name);
    await tasksPage.shouldNotExist(task.name);
  });
});
