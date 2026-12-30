# 🚀 Playwright Framework Agents

### Modern UI Test Automation Framework | Playwright · TypeScript · GitHub Actions

<p align="center">
  <img src="https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-Framework-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-2088FF?logo=githubactions&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-Active%20Development-orange" />
</p>

---

## 📌 Overview

**Playwright Framework Agents** is a scalable browser automation project built using **Playwright and TypeScript**, designed to demonstrate maintainable test automation practices and reliable end-to-end testing.

The framework follows the **Page Object Model (POM)**, uses reusable fixtures, externalized test data, environment-based configuration, and GitHub Actions for continuous integration.

The project currently focuses on UI automation, with AI-assisted testing capabilities planned for future development.

## ✨ Key Features

- 🎭 **Playwright Test** – Reliable browser automation and test execution.
- 📘 **TypeScript** – Strong typing and maintainable code.
- 🏗️ **Page Object Model** – Reusable and structured page classes.
- 🔧 **Custom Fixtures** – Shared setup and reusable test dependencies.
- 📂 **External Test Data** – JSON-based test data management.
- ⚙️ **Environment Configuration** – Centralized configuration using dotenv.
- 📸 **Test Diagnostics** – Screenshots, videos, and traces on failure.
- 📊 **HTML Reporting** – Detailed test execution reports.
- 🔄 **CI/CD Integration** – Automated execution through GitHub Actions.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| Page Object Model | Framework architecture |
| JSON | Test data management |
| ExcelJS | Spreadsheet data handling dependency |
| dotenv | Environment configuration |
| Git & GitHub | Version control |
| GitHub Actions | CI/CD pipeline |

## 🏛️ Framework Architecture

```text
PlaywrightFrameworkAgents/
│
├── .github/
│   └── workflows/
│       └── demoshop.yml
│
├── src/
│   ├── fixtures/
│   │   └── baseFixture.ts
│   │
│   ├── pages/
│   │   ├── LoginPage.ts
│   │   ├── HomePage.ts
│   │   ├── RegisterPage.ts
│   │   ├── CategoryPage.ts
│   │   ├── ProductListPage.ts
│   │   ├── ProductDetailsPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts
│   │   └── OrderConfirmationPage.ts
│   │
│   └── utils/
│       ├── dataReader.ts
│       └── envConfig.ts
│
├── test-data/
│
├── tests/
│   └── UI/
│       └── login.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## 🧪 Test Coverage

The framework includes UI automation around:

| Module | Test Scenarios |
|---|---|
| Authentication | Login and logout |
| Login Validation | Invalid credentials and empty-field validation |
| Home Page | Navigation and page interactions |
| Product Modules | Category and product page interactions |
| Shopping Cart | Cart-related page interactions |
| Checkout | Checkout page structure and interactions |

*Coverage will expand as additional test scenarios are implemented.*

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/NarendraJavvadi2004/PlaywrightFrameworkAgents.git
```

### 2. Navigate to the project

```bash
cd PlaywrightFrameworkAgents
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

For Linux CI environments:

```bash
npx playwright install --with-deps
```

## 🔐 Environment Configuration

Create a `.env` file in the project root.

```env
BASE_URL=https://demowebshop.tricentis.com

TEST_EMAIL=your_test_email
TEST_PASSWORD=your_test_password

TEST_FIRST_NAME=YourFirstName
TEST_LAST_NAME=YourLastName
TEST_COUNTRY=YourCountry
TEST_CITY=YourCity
TEST_ADDRESS=YourAddress
TEST_POSTAL_CODE=YourPostalCode
TEST_PHONE=YourPhoneNumber
```

**Security:** Never commit real credentials or sensitive information. Use GitHub Secrets for CI/CD credentials.

## ▶️ Running Tests

| Command | Description |
|---|---|
| `npm test` | Run the test suite |
| `npm run test:headed` | Run tests with browser UI |
| `npm run test:debug` | Debug test execution |
| `npm run test:ui-mode` | Open Playwright UI mode |
| `npm run test:chromium` | Run Chromium tests |
| `npm run typecheck` | Check TypeScript types |
| `npm run report` | Open HTML report |

Run individual tests:

```bash
npx playwright test tests/UI/login.spec.ts
```

## 🔄 CI/CD Pipeline

The project integrates with **GitHub Actions** to automate test execution.

### Pipeline workflow

1. Checkout the repository.
2. Set up Node.js.
3. Install project dependencies.
4. Install Playwright browsers.
5. Execute automated tests.
6. Upload test reports as workflow artifacts.

Workflow configuration:

`.github/workflows/demoshop.yml`

[![GitHub Actions](https://github.com/NarendraJavvadi2004/PlaywrightFrameworkAgents/actions/workflows/demoshop.yml/badge.svg)](https://github.com/NarendraJavvadi2004/PlaywrightFrameworkAgents/actions)

## 🧠 Engineering Practices

- Reusable page objects and fixtures.
- Separation of test logic and page interactions.
- Centralized environment configuration.
- Externalized test data.
- Type-safe automation code.
- Failure diagnostics and reporting.
- Automated CI execution.

## 🚧 Roadmap

The following are planned enhancements, not claims of already implemented functionality.

- [ ] Expand UI test coverage.
- [ ] Add API automation.
- [ ] Implement cross-browser execution.
- [ ] Add Docker-based execution.
- [ ] Improve test data setup and cleanup.
- [ ] Explore Playwright MCP integration.
- [ ] Develop AI-assisted test generation.
- [ ] Explore failure analysis and guarded self-healing agents.

## 👨‍💻 Author

**Narendra Javvadi**

Software Test Automation | Playwright | TypeScript | Java | Selenium | API Testing

[![GitHub](https://img.shields.io/badge/GitHub-NarendraJavvadi2004-181717?logo=github)](https://github.com/NarendraJavvadi2004)

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.

**Built with curiosity, automation, and continuous learning.** 🚀
