import { expect, test } from "@playwright/test";
import { TaskModel } from "./fixtures/task.model";

const baseUrl = "http://localhost:8080";

test("deve poder cadastrar uma nova tarefa", async ({ page, request }) => {
  // Dado que eu tenho uma nova tarefa
  const task: TaskModel = {
    name: "Ler um livro sobre TypeScript",
    is_done: false,
  };
  await request.delete(`http://localhost:3333/helper/tasks/${task.name}`);

  // E que estou na página de cadastro
  await page.goto(baseUrl);

  // Quando faço o cadastro dessa tarefa

  const inputTaskName = page.locator("input[class*=InputNewTask]");
  await inputTaskName.fill(task.name);
  await page.click("css=button >> text=Create");

  // Então essa tarefa deve ser exibida na lista
  const target = page.locator(`css=.task-item p >> text=${task.name}`);
  await expect(target).toBeVisible();
});

test("Test: there should not be a duplicate task", async ({
  page,
  request,
}) => {
  const task: TaskModel = {
    name: "Comprar Ketchup",
    is_done: false,
  };

  await request.delete(`http://localhost:3333/helper/tasks/${task.name}`);
  const response = await request.post("http://localhost:3333/tasks", {
    data: task,
    headers: {
      "Content-Type": "application/json",
    },
  });

  expect(response.ok()).toBeTruthy();

  await page.goto(baseUrl);

  const inputTaskName = page.locator("input[class*=InputNewTask]");

  await inputTaskName.fill(task.name);
  await page.click("css=button >> text=Create");

  const target = page.locator(".swal2-html-container");
  await expect(target).toHaveText("Task already exists!");
  await page.click("css=button >> text=Ok");
});
