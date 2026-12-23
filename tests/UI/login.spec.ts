import { test, expect } from '../../src/fixtures/baseFixture.js';
import { envConfig } from '../../src/utils/envConfig.js';
import { readJsonData } from '../../src/utils/dataReader.js';

interface LoginData {
  invalidPassword: string;
  invalidEmail: string;
  invalidCredentialsMessage: string;
}

const loginData = readJsonData<LoginData>('loginData.json');

test.describe('Login and Logout', () => {
  test('AUTH-002 - invalid password is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(loginData.invalidEmail, loginData.invalidPassword);
    await expect(loginPage.validationSummary).toContainText(loginData.invalidCredentialsMessage);
  });

  test('AUTH-003 - empty credentials show validation', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.loginButton.click();
    await expect(loginPage.validationSummary).toContainText(loginData.invalidCredentialsMessage);
  });

  test('AUTH-005 - login controls are visible', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('AUTH-001 - valid environment credentials log in', async ({ page, loginPage }) => {
    test.skip(!envConfig.testEmail || !envConfig.testPassword, 'TEST_EMAIL and TEST_PASSWORD are not configured');
    await loginPage.open();
    await loginPage.login(envConfig.testEmail!, envConfig.testPassword!);
    await expect(loginPage.accountLink(envConfig.testEmail!)).toBeVisible();
  });

  test('AUTH-007 - logout clears authenticated session', async ({ page, loginPage }) => {
    test.skip(!envConfig.testEmail || !envConfig.testPassword, 'TEST_EMAIL and TEST_PASSWORD are not configured');
    await loginPage.open();
    await loginPage.login(envConfig.testEmail!, envConfig.testPassword!);
    await loginPage.logout();
    await expect(page.getByRole('link', { name: 'Register' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log in', exact: true }).first()).toBeVisible();
  });
});
