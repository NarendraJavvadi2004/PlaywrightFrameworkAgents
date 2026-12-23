import 'dotenv/config';

const configuredBaseUrl = process.env.BASE_URL?.trim();
const baseUrl =
  configuredBaseUrl && !configuredBaseUrl.toLowerCase().includes('saucedemo')
    ? configuredBaseUrl
    : 'https://demowebshop.tricentis.com';

export interface EnvConfig {
  baseUrl: string;
  testEmail?: string;
  testPassword?: string;
  testFirstName?: string;
  testLastName?: string;
  testCountry?: string;
  testCity?: string;
  testAddress?: string;
  testPostalCode?: string;
  testPhone?: string;
}

export const envConfig: EnvConfig = {
  baseUrl,
  testEmail: process.env.TEST_EMAIL,
  testPassword: process.env.TEST_PASSWORD,
  testFirstName: process.env.TEST_FIRST_NAME,
  testLastName: process.env.TEST_LAST_NAME,
  testCountry: process.env.TEST_COUNTRY,
  testCity: process.env.TEST_CITY,
  testAddress: process.env.TEST_ADDRESS,
  testPostalCode: process.env.TEST_POSTAL_CODE,
  testPhone: process.env.TEST_PHONE,
};
