import { expect, Locator, Page } from "@playwright/test";
import { TaskModel } from "../../../fixtures/task.model";

export class TasksPage {
  private readonly page: Page;
  readonly inputTaskName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inputTaskName = page.locator("input[class*=InputNewTask]");
  }

  async go(url: string) {
    await this.page.goto(url);
  }

  async create(task: TaskModel) {
    await this.inputTaskName.fill(task.name);
    await this.page.click("css=button >> text=Create");
  }

  async shouldHaveText(taskName: string) {
    const target = this.page.locator(`css=.task-item p >> text=${taskName}`);
    await expect(target).toBeVisible();
  }

  async alertHaveText(text: string) {
    const target = this.page.locator(".swal2-html-container");
    await expect(target).toHaveText(text);
    await this.page.click("css=button >> text=Ok");
  }
}
