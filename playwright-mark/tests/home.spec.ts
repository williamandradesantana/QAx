import { test, expect } from "@playwright/test";

const baseUrl: string = "/";

test("webapp deve estar online", async ({ page }) => {
  const placeholderTextForAddingANewTask: string = "Add a new Task";

  await page.goto(baseUrl);

  await expect(page).toHaveTitle("Gerencie suas tarefas com Mark L");
  await expect(
    page.getByPlaceholder(placeholderTextForAddingANewTask),
  ).toBeVisible();
});
