# 🚀 Playwright Automation Framework (Real-Time Project)

### 👩‍💻 Created by Pavana (QA Engineer)

---

## 📌 Project Overview

Hi, I am Pavana.

This is a **real-time automation testing project** built using Playwright for an **E-commerce application (SauceDemo)**.
The framework is designed using  like Page Object Model (POM), reusable utilities, and scalable structure.

🔗 Application Under Test: https://www.saucedemo.com/

---

## 🎯 Objective

The goal of this project is to automate real-world user scenarios such as:

* User Login
* Adding products to cart
* Completing checkout process
* Basic API validation

This project demonstrates how automation is implemented in real companies.

---

## 🏗️ Framework Design

This framework is built using:

* **Playwright (JavaScript)**
* **Page Object Model (POM)**
* **Modular & Scalable Architecture**
* **Test Data Management (JSON)**
* **Reusable Utilities**

---

## 📂 Project Structure

```
playwright-framework/
│
├── tests/
│   ├── ui/
│   │   ├── login.spec.js
│   │   ├── addToCart.spec.js
│   │   └── checkout.spec.js
│   │
│   ├── api/
│       └── inventoryAPI.spec.js
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   └── CheckoutPage.js
│
├── api/
│   └── APIClient.js
│
├── utils/
│   ├── configReader.js
│   ├── logger.js
│   └── commonActions.js
│
├── test-data/
│   └── user.json
│
├── env/
│   └── qa.env
│
├── reports/
├── screenshots/
│
├── playwright.config.js
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/playwright-framework.git
cd playwright-framework
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Install Playwright browsers

```bash
npx playwright install
```

---

## ▶️ Test Execution

### Run all tests

```bash
npx playwright test
```

### Run UI tests

```bash
npx playwright test tests/ui
```

### Run API tests

```bash
npx playwright test tests/api
```

### Run in headed mode

```bash
npx playwright test --headed
```

---

## 📊 Reporting

* HTML reports are generated inside the **reports/** folder
* Screenshots are captured on failure
* Videos are recorded for failed tests

---

## 🧪 Test Scenarios Covered

### ✅ Login

* Valid login
* Invalid login

### ✅ Add to Cart

* Add single product
* Add multiple products

### ✅ Checkout

* Enter user details
* Complete purchase flow

---

## 💡 Key Features

* Page Object Model (POM)
* UI + API automation
* Reusable utilities
* Environment configuration
* Clean and maintainable code
* Scalable framework

---

## ⭐ Thank You

Thanks for checking out my project!


## 📄 Test Scenarios Covered

### ✅ Login Test
- Valid login
- Invalid login

### ✅ Add to Cart
- Add single product
- Add multiple products

### ✅ Checkout Flow
- Enter user details
- Complete purchase
