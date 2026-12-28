import { test } from "@playwright/test";

const baseUrl = "http://localhost:8080";

test("deve poder cadastrar uma nova tarefa", async ({ page, request }) => {
  const taskName: string = "Ler um livro sobre TypeScript";

  await request.delete(`http://localhost:3333/helper/tasks/${taskName}`);

  await page.goto(baseUrl);

  const inputTaskName = page.locator("input[class*=InputNewTask]");
  await inputTaskName.fill(taskName);

  await page.click("css=button >> text=Create");
});
