import { test } from "@playwright/test";
import { fakerAdapter } from "../adapters/faker.adapter";

const baseUrl = "http://localhost:8080";

test("deve poder cadastrar uma nova tarefa", async ({ page }) => {
  await page.goto(baseUrl);

  const inputTaskName = page.locator("input[class*=InputNewTask]");
  await inputTaskName.fill(fakerAdapter.lorem.words());

  await page.click("css=button >> text=Create");
});
