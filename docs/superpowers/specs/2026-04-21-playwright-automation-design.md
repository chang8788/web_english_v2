# Playwright Automation Design

## Goal
Establish a robust, maintainable UI automation framework using Playwright and Javascript for testing https://www.automationexercise.com, specifically covering Test Cases 1, 2, and 3.

## Architecture & Structure
We will adopt the **Page Object Model (POM)** pattern to separate test logic from UI definitions.

**Directory Structure**:
- `pages/`: Page Object classes (HomePage, LoginPage, SignupPage)
- `tests/`: Spec files using `test.describe` and `test` from `@playwright/test`
- `utils/`: Helpers, such as fake data generators using `@faker-js/faker`

## Data Management
To ensure Test Case 1 (Registration) works reliably without encountering "Email already exists" errors, we will dynamically generate user information (names, emails) via `@faker-js/faker`.

## Test Scenarios to Cover
1. **TC1**: Register User
2. **TC2**: Login User with correct email and password
3. **TC3**: Login User with incorrect email and password
