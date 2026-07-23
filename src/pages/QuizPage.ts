import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

type LessonPeriod = "Ранок" | "День" | "Вечір";

export type ChildAge =
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "11"
  | "12"
  | "13+ років";

export type EnglishKnowledgeAnswer = "Вже почав вивчати" | "Ніколи не вивчав";

export type LessonPlanAnswer = "2" | "3" | "4";

export type MainGoalAnswer =
  | "Покращити оцінки в школі"
  | "Подорожувати з упевненістю"
  | "Вільно говорити"
  | "Комплексна підготовка";

export type ScheduleFlexibilityAnswer = "Так" | "Ні";

export type ChildDeviceAnswer = "Так" | "Ні";

export type SpeakingClubsAnswer = "Так" | "Ні";

export type ProgressAnswer = "Чим швидше, тим краще!" | "Поступове навчання";

export type HomeworkAnswer = "Так" | "Ні";

export type LessonFormatAnswer = "В ігровій формі" | "Як у школі";

export type TemperamentChild = "Спокійний" | "Непосидючий";

export type ChildHobbyAnswer =
  | "Подорожі"
  | "Тварини"
  | "Малювання"
  | "Майнкрафт"
  | "Конструктор"
  | "Креативність"
  | "Роблокс"
  | "Принцеси Disney";

export class QuizPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.page.goto("age-range");
  }

  async selectOption(expectedStep: string, option: string): Promise<void> {
    const previousStep = this.getCurrentStep();

    if (previousStep !== expectedStep) {
      throw new Error(
        `Expected step "${expectedStep}", but current step is "${previousStep}"`,
      );
    }

    const optionButton = this.page.getByRole("button", {
      name: option,
      exact: true,
    });

    await optionButton.click();
    await this.waitForStepChange(previousStep);
  }

  async selectAge(age: ChildAge): Promise<void> {
    await this.selectOption("age-range", age);
  }

  async selectEnglishKnowledge(answer: EnglishKnowledgeAnswer): Promise<void> {
    await this.selectOption("child-know-english", answer);
  }

  async selectLessonPlan(answer: LessonPlanAnswer): Promise<void> {
    const previousStep = this.getCurrentStep();

    if (previousStep !== "plan-lesson") {
      throw new Error(
        `Expected step "plan-lesson", but current step is "${previousStep}"`,
      );
    }

    const optionIndex = Number(answer) - 2;
    await this.page
      .getByRole("button", { name: "рази в тиждень", exact: true })
      .nth(optionIndex)
      .click();

    await this.waitForStepChange(previousStep);
  }

  async selectMainGoal(answer: MainGoalAnswer): Promise<void> {
    await this.selectOption("main-thing", answer);
  }

  async selectScheduleFlexibility(
    answer: ScheduleFlexibilityAnswer,
  ): Promise<void> {
    await this.selectOption("schedule-flexibility", answer);
  }

  async continueFromStep(expectedStep: string): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== expectedStep) {
      throw new Error(
        `Expected step "${expectedStep}", but current step is "${currentStep}"`,
      );
    }

    await this.page
      .getByRole("button", {
        name: "Далі",
        exact: true,
      })
      .click();

    await this.waitForStepChange(currentStep);
  }

  async selectChildDevice(answer: ChildDeviceAnswer): Promise<void> {
    await this.selectOption("child-device", answer);
  }

  async selectSpeakingClubs(answer: SpeakingClubsAnswer): Promise<void> {
    await this.selectOption("speaking-clubs", answer);
  }

  async selectProgress(answer: ProgressAnswer): Promise<void> {
    await this.selectOption("progress", answer);
  }

  async selectHomework(answer: HomeworkAnswer): Promise<void> {
    await this.selectOption("homework", answer);
  }

  async selectLessonFormat(answer: LessonFormatAnswer): Promise<void> {
    await this.selectOption("lesson-format", answer);
  }

  async fillChildName(name: string): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "child-name") {
      throw new Error(
        `Expected step "child-name", but current step is "${currentStep}"`,
      );
    }

    const nameField = this.page.getByRole("textbox", { name: "Ім'я дитини" });
    await nameField.clear();
    await nameField.fill(name);
  }

  async submitChildName(): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "child-name") {
      throw new Error(
        `Expected step "child-name", but current step is "${currentStep}"`,
      );
    }

    await this.page
      .getByRole("button", { name: "Продовжити", exact: true })
      .click();
  }

  async submitValidChildName(): Promise<void> {
    const previousStep = this.getCurrentStep();

    if (previousStep !== "child-name") {
      throw new Error(
        `Expected step "child-name", but current step is "${previousStep}"`,
      );
    }

    await this.page
      .getByRole("button", { name: "Продовжити", exact: true })
      .click();
    await this.waitForStepChange(previousStep);
  }

  getChildNameError(): Locator {
    return this.page.getByText(/Це поле|Ім.я має містити лише літери/);
  }

  async selectTemperamentChild(answer: TemperamentChild): Promise<void> {
    await this.selectOption("temperament-child", answer);
  }

  getChildHobbyOption(hobby: ChildHobbyAnswer): Locator {
    return this.page.getByRole("button", { name: hobby, exact: true });
  }

  async selectChildHobbies(hobbies: ChildHobbyAnswer[]): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "child-hobby") {
      throw new Error(
        `Expected step "child-hobby", but current step is "${currentStep}"`,
      );
    }

    for (const hobby of hobbies) {
      await this.getChildHobbyOption(hobby).click();
    }
  }

  async submitChildHobbies(): Promise<void> {
    const previousStep = this.getCurrentStep();

    if (previousStep !== "child-hobby") {
      throw new Error(
        `Expected step "child-hobby", but current step is "${previousStep}"`,
      );
    }

    await this.page
      .getByRole("button", { name: "Продовжити", exact: true })
      .click();
    await this.waitForStepChange(previousStep);
  }

  async fillUserName(name: string): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "user-info-name") {
      throw new Error(
        `Expected step "user-info-name", but current step is "${currentStep}"`,
      );
    }

    const nameField = this.page.getByRole("textbox", {
      name: "Ім'я одного з батьків",
    });
    await nameField.clear();
    await nameField.fill(name);
  }

  async submitUserName(): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "user-info-name") {
      throw new Error(
        `Expected step "user-info-name", but current step is "${currentStep}"`,
      );
    }

    await this.page
      .locator("form")
      .getByRole("button", { name: "Продовжити", exact: true })
      .click();
  }

  getUserNameError(): Locator {
    return this.page.getByText(/Це поле|Ім.я має містити лише літери/);
  }

  getUserRoleDialog(): Locator {
    return this.page.getByRole("dialog");
  }

  async selectUserRole(
    role: "Я — дитина" | "Я — мати або батько",
  ): Promise<void> {
    const previousStep = this.getCurrentStep();
    const roleDialog = this.getUserRoleDialog();

    await roleDialog.waitFor({ state: "visible" });
    await roleDialog.getByRole("button", { name: role, exact: true }).click();
    await this.waitForStepChange(previousStep);
  }

  async submitValidUserName(
    role: "Я — дитина" | "Я — мати або батько" = "Я — мати або батько",
  ): Promise<void> {
    await this.submitUserName();
    await this.selectUserRole(role);
  }

  getTermsOfUseLink(): Locator {
    return this.page.getByRole("link", { name: "угоду користувача" });
  }

  async openTermsOfUse(): Promise<Page> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "user-info-name") {
      throw new Error(
        `Expected step "user-info-name", but current step is "${currentStep}"`,
      );
    }

    const popupPromise = this.page.waitForEvent("popup");
    await this.getTermsOfUseLink().click();
    return popupPromise;
  }

  async openFriendCodeField(): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "user-info-name") {
      throw new Error(
        `Expected step "user-info-name", but current step is "${currentStep}"`,
      );
    }

    await this.page
      .getByRole("button", { name: "Вказати код друга", exact: true })
      .click();
    await this.page
      .getByRole("textbox", { name: "Код друга" })
      .waitFor({ state: "visible" });
  }

  async fillFriendCode(code: string): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "user-info-name") {
      throw new Error(
        `Expected step "user-info-name", but current step is "${currentStep}"`,
      );
    }

    const friendCodeField = this.page.getByRole("textbox", {
      name: "Код друга",
    });
    await friendCodeField.clear();
    await friendCodeField.fill(code);
  }

  async fillPhoneNumber(phone: string): Promise<void> {
    const currentStep = this.getCurrentStep();

    if (currentStep !== "user-info-phone") {
      throw new Error(
        `Expected step "user-info-phone", but current step is "${currentStep}"`,
      );
    }

    const phoneField = this.getPhoneNumberField();

    await phoneField.pressSequentially(phone);
  }

  getPhoneNumberField(): Locator {
    return this.page.getByRole("textbox", {
      name: "+380 50 123 4567",
    });
  }

  getPhoneContinueButton(): Locator {
    return this.page
      .locator("form", { has: this.getPhoneNumberField() })
      .getByRole("button", { name: "Продовжити", exact: true });
  }

  getPhoneValidationError(): Locator {
    return this.page.getByText("Номер занадто короткий");
  }

  getEmailField(): Locator {
    return this.page.getByRole("textbox", {
      name: "Ваш е-mail",
    });
  }

  getEmailButton(): Locator {
    return this.page
      .locator("form", { has: this.getEmailField() })
      .getByRole("button", { name: "Продовжити", exact: true });
  }

  dismissEmailButton(): Locator {
    return this.page
      .locator("form", { has: this.getEmailField() })
      .getByText("Пропустити", { exact: true });
  }
}
