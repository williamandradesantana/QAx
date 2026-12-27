import { test, expect } from "@playwright/test";

const baseUrl = "http://localhost:8080";

test("deve poder cadastrar uma nova tarefa", async ({ page }) => {
  await page.goto(baseUrl);

  //await page.fill("#newTask", "Ler um livro de TypeScript");
  //   await page.fill(
  //     'input[placeholder="Add a new Task"]',
  //     "Ler um livro de TypeScript",
  //   );
  await page.fill("input[class*=InputNewTask]", "Ler um livro de TypeScript");
  await page.click('button[type="submit"]');
  await expect(page.getByText("Ler um livro de TypeScript")).toBeVisible();
});
