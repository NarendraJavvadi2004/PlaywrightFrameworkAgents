import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';
import { RegistrationData } from '../../src/pages/RegisterPage.js';

interface RegisterData {
  valid: Omit<RegistrationData, 'email'>;
  invalidEmail: string;
  passwordMismatch: {
    password: string;
    confirmPassword: string;
  };
}

const registerData = readJsonData<RegisterData>('registerData.json');

function uniqueEmail(prefix = 'qa.playwright'): string {
  return `${prefix}.${Date.now()}@example.com`;
}

test.describe('Registration', () => {
  test('REG-002 - required fields show validation', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.registerButton.click();
    await expect(registerPage.firstNameError).toBeVisible();
  });

  test('REG-003 - password mismatch is rejected', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.register({
      gender: registerData.valid.gender,
      firstName: registerData.valid.firstName,
      lastName: registerData.valid.lastName,
      email: uniqueEmail(),
      password: registerData.passwordMismatch.password,
      confirmPassword: registerData.passwordMismatch.confirmPassword,
    });
    await expect(registerPage.confirmPasswordError).toBeVisible();
  });

  test('REG-001 - valid registration succeeds', async ({ registerPage, page }) => {
    await registerPage.open();
    await registerPage.register({
      ...registerData.valid,
      email: uniqueEmail(),
    });
    await expect(registerPage.getRegistrationSuccessMessage()).toBeVisible();
    await expect(page).toHaveURL(/\/registerresult\/1$/);
  });

  test('REG-005 - malformed email is rejected', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.register({
      gender: registerData.valid.gender,
      firstName: registerData.valid.firstName,
      lastName: registerData.valid.lastName,
      email: registerData.invalidEmail,
      password: registerData.valid.password,
      confirmPassword: registerData.valid.confirmPassword,
    });
    await expect(registerPage.emailError).toBeVisible();
  });
});
