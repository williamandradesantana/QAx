import { test, expect } from "@playwright/test";

const baseUrl = "http://localhost:8080";

test("deve poder cadastrar uma nova tarefa", async ({ page }) => {
  const taskName: string = "Ler um de TypeScript";

  await page.goto(baseUrl);

  const inputTaskName = page.locator("input[class*=InputNewTask]");
  await inputTaskName.fill(taskName);

  //   await page.click("xpath=//button[contains(text(), 'Create')]");
  await page.click("css=button >> text=Create");
});
