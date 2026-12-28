import { expect, test } from "@playwright/test";

const baseUrl = "http://localhost:8080";

test("deve poder cadastrar uma nova tarefa", async ({ page, request }) => {
  // Dado que eu tenho uma nova tarefa
  const taskName: string = "Ler um livro sobre TypeScript";
  await request.delete(`http://localhost:3333/helper/tasks/${taskName}`);

  // E que estou na página de cadastro
  await page.goto(baseUrl);

  // Quando faço o cadastro dessa tarefa

  const inputTaskName = page.locator("input[class*=InputNewTask]");
  await inputTaskName.fill(taskName);
  await page.click("css=button >> text=Create");

  // Então essa tarefa deve ser exibida na lista
  const target = page.locator(`css=.task-item p >> text=${taskName}`);
  await expect(target).toBeVisible();
});
