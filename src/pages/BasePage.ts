import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected getCurrentStep(): string {
    const pathname = new URL(this.page.url()).pathname;
    const segments = pathname.split('/').filter(Boolean);

    return segments.at(-1) ?? '';
  }

  protected async waitForStepChange(previousStep: string): Promise<void> {
    await this.page.waitForURL((url) => {
      const segments = url.pathname.split('/').filter(Boolean);
      const currentStep = segments.at(-1) ?? '';

      return currentStep !== previousStep;
    });
  }
}