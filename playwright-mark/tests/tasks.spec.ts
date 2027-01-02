import { expect, test } from "@playwright/test";
import { TaskModel } from "./fixtures/task.model";
import { createTask, deleteTaskByHelper } from "./support/helpers";
import { TasksPage } from "./support/pages/tasks";

import data from "./fixtures/tasks.json";

const baseUrl = "/";

let tasksPage: TasksPage;

test.beforeEach(({ page }) => {
  tasksPage = new TasksPage(page);
});

test.describe("Register", () => {
  test("Test: when a task is valid, it can be created", async ({ request }) => {
    const task = data.success as TaskModel;

    await deleteTaskByHelper(task.name, request);

    await tasksPage.go(baseUrl);
    await tasksPage.create(task);

    await tasksPage.shouldHaveText(task.name);
  });

  test("Test: there should not be a duplicate task", async ({ request }) => {
    const task = data.duplicate as TaskModel;

    await deleteTaskByHelper(task.name, request);
    await createTask(task, request);

    await tasksPage.go(baseUrl);
    await tasksPage.create(task);

    await tasksPage.alertHaveText("Task already exists!");
  });

  test("Test: when task name is blank cannot be registred", async ({}) => {
    const task = data.required as TaskModel;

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
    request,
  }) => {
    const task = data.update as TaskModel;

    await deleteTaskByHelper(task.name, request);
    await createTask(task, request);

    await tasksPage.go(baseUrl);
    await tasksPage.toggle(task.name);
    await tasksPage.shouldBeDone(task.name);
  });
});

test.describe("Delete", () => {
  test("Test: Test: when a task is created, it can be deleted", async ({
    request,
  }) => {
    const task = data.delete as TaskModel;
    await deleteTaskByHelper(task.name, request);
    await createTask(task, request);

    await tasksPage.go(baseUrl);
    await tasksPage.remove(task.name);
    await tasksPage.shouldNotExist(task.name);
  });
});
