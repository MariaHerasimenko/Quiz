import { expect, test } from "@playwright/test";
import { QuizPage } from "../src/pages/QuizPage.js";
import { faker } from "@faker-js/faker";

test.describe("Quiz flow", () => {
  test("Should complete all steps", async ({ page }) => {
    const quiz = new QuizPage(page);

    await quiz.open();
    await expect(page).toHaveURL(/age-range/);

    await quiz.selectAge("7");
    await expect(page).toHaveURL(/child-know-english/);

    await quiz.selectEnglishKnowledge("Ніколи не вивчав");
    await expect(page).toHaveURL(/plan-lesson/);

    await quiz.selectLessonPlan("3");
    await expect(page).toHaveURL(/main-thing/);

    await quiz.selectMainGoal("Вільно говорити");
    await expect(page).toHaveURL(/schedule-flexibility/);

    await quiz.selectScheduleFlexibility("Так");
    await expect(page).toHaveURL(/control-schedule/);

    await quiz.continueFromStep("control-schedule");
    await expect(page).toHaveURL(/child-device/);

    await quiz.selectChildDevice("Так");
    await expect(page).toHaveURL(/child-device-advice/);

    await quiz.continueFromStep("child-device-advice");
    await expect(page).toHaveURL(/speaking-clubs/);

    await quiz.selectSpeakingClubs("Так");
    await expect(page).toHaveURL(/speaking-clubs-info/);

    await quiz.continueFromStep("speaking-clubs-info");
    await expect(page).toHaveURL(/progress/);

    await quiz.selectProgress("Чим швидше, тим краще!");
    await expect(page).toHaveURL(/homework/);

    await quiz.selectHomework("Так");
    await expect(page).toHaveURL(/repeat-material/);

    await quiz.continueFromStep("repeat-material");
    await expect(page).toHaveURL(/lesson-format/);

    await quiz.selectLessonFormat("В ігровій формі");
    await expect(page).toHaveURL(/child-name/);

    const nameField = page.getByRole("textbox", { name: "Ім'я дитини" });

    await expect(nameField).toHaveValue("");
    await quiz.submitChildName();
    await expect(quiz.getChildNameError()).toBeVisible();
    await expect(page).toHaveURL(/child-name/);

    await quiz.fillChildName("A".repeat(31));
    await expect(nameField).toHaveValue("A".repeat(31));
    await quiz.submitChildName();
    await expect(quiz.getChildNameError()).toBeVisible();
    await expect(page).toHaveURL(/child-name/);

    await quiz.fillChildName("1");
    await quiz.submitChildName();
    await expect(quiz.getChildNameError()).toBeVisible();
    await expect(page).toHaveURL(/child-name/);

    await quiz.fillChildName("@");
    await quiz.submitChildName();
    await expect(quiz.getChildNameError()).toBeVisible();
    await expect(page).toHaveURL(/child-name/);

    await quiz.fillChildName("John");
    await quiz.submitValidChildName();
    await expect(page).toHaveURL(/temperament-child/);

    await quiz.selectTemperamentChild("Спокійний");
    await expect(page).toHaveURL(/child-hobby/);

    const continueButton = page.getByRole("button", {
      name: "Продовжити",
      exact: true,
    });
    await expect(continueButton).toBeDisabled();

    await quiz.selectChildHobbies(["Подорожі"]);
    await expect(quiz.getChildHobbyOption("Подорожі")).toHaveAttribute(
      "data-active",
      "true",
    );
    await expect(continueButton).toBeEnabled();

    await quiz.selectChildHobbies(["Тварини"]);
    await expect(quiz.getChildHobbyOption("Тварини")).toHaveAttribute(
      "data-active",
      "true",
    );
    await expect(quiz.getChildHobbyOption("Подорожі")).toHaveAttribute(
      "data-active",
      "true",
    );

    await quiz.getChildHobbyOption("Подорожі").click();
    await expect(quiz.getChildHobbyOption("Подорожі")).not.toHaveAttribute(
      "data-active",
      "true",
    );
    await expect(quiz.getChildHobbyOption("Тварини")).toHaveAttribute(
      "data-active",
      "true",
    );

    await quiz.selectChildHobbies(["Подорожі"]);
    await expect(quiz.getChildHobbyOption("Подорожі")).toHaveAttribute(
      "data-active",
      "true",
    );

    await quiz.submitChildHobbies();
    await expect(page).toHaveURL(/user-info-name/);

    const userNameField = page.getByRole("textbox", {
      name: "Ім'я одного з батьків",
    });

    await expect(userNameField).toHaveValue("");
    await quiz.submitUserName();
    await expect(quiz.getUserNameError()).toBeVisible();
    await expect(page).toHaveURL(/user-info-name/);

    await quiz.fillUserName("A".repeat(31));
    await expect(userNameField).toHaveValue("A".repeat(31));
    await quiz.submitUserName();
    await expect(quiz.getUserNameError()).toBeVisible();
    await expect(page).toHaveURL(/user-info-name/);

    await quiz.fillUserName("1");
    await quiz.submitUserName();
    await expect(quiz.getUserNameError()).toBeVisible();
    await expect(page).toHaveURL(/user-info-name/);

    await quiz.fillUserName("@");
    await quiz.submitUserName();
    await expect(quiz.getUserNameError()).toBeVisible();
    await expect(page).toHaveURL(/user-info-name/);

    await quiz.fillUserName("Олена");

    await quiz.openFriendCodeField();
    const friendCodeField = page.getByRole("textbox", { name: "Код друга" });
    await expect(friendCodeField).toBeVisible();

    await quiz.fillFriendCode("TESTCODE");
    await expect(friendCodeField).toHaveValue("TESTCODE");
    await quiz.fillFriendCode("");

    await expect(quiz.getTermsOfUseLink()).toBeVisible();
    await expect(quiz.getTermsOfUseLink()).toHaveAttribute(
      "href",
      /terms-of-services-allright/,
    );
    await expect(quiz.getTermsOfUseLink()).toHaveAttribute("target", "_blank");

    await quiz.submitUserName();
    await expect(quiz.getUserRoleDialog()).toBeVisible();
    await expect(
      quiz.getUserRoleDialog().getByText("Вкажіть, хто заповнює анкету?"),
    ).toBeVisible();

    await quiz.selectUserRole("Я — мати або батько");
    await expect(page).toHaveURL(/user-info-phone/);

    await quiz.getPhoneNumberField().clear();
    await expect(quiz.getPhoneNumberField()).toHaveValue("");
    await expect(quiz.getPhoneContinueButton()).toBeDisabled();
    await expect(quiz.getPhoneValidationError()).toBeVisible();
    await expect(page).toHaveURL(/user-info-phone/);

    await quiz.fillPhoneNumber("123");
    await expect(quiz.getPhoneNumberField()).toHaveValue("123");
    await expect(quiz.getPhoneContinueButton()).toBeDisabled();
    await expect(quiz.getPhoneValidationError()).toBeVisible();
    await expect(page).toHaveURL(/user-info-phone/);

    await quiz.getPhoneNumberField().clear();

    const operatorCodes = [ '50', '63', '66', '67', '68', '73','93', '95', '96', '97', '98', '99'];

    const phoneNumber = faker.helpers.arrayElement(operatorCodes) + faker.string.numeric(7);
    await quiz.getPhoneNumberField().click();
    await quiz.fillPhoneNumber(phoneNumber);
    await expect(quiz.getPhoneContinueButton()).toBeEnabled();
    await quiz.getPhoneContinueButton().click();
    await expect(page).toHaveURL(/user-info-email/);

    await quiz.getEmailField().click();
    await expect(quiz.getEmailButton()).toBeDisabled();
    await expect(quiz.dismissEmailButton()).toBeVisible();
    await quiz.dismissEmailButton().click();

    await expect(page).toHaveURL(/request-gotten/);
  });
});
