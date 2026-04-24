# Broken Builds, Missing Checks: Repairing an API Test Suite

## Overview

AutoTrack Pro is a task management platform. Their backend team recently shipped a REST API for task operations, but the QA engineer who started the Newman test collection left before completing it. Several requests have placeholder test scripts with no assertions, and one test has a known bug in its assertion logic. Your job is to complete the suite and answer two written questions about test automation strategy.

## File Structure

```
./
├── README.md                             (PROVIDED)
├── QUESTIONS.md                          (EDIT THIS)
├── package.json                          (PROVIDED)
├── .gitignore                            (PROVIDED)
├── server/
│   └── server.js                         (PROVIDED)
├── tests/
│   └── autotrack_collection.json         (EDIT THIS)
└── __tests__/
    └── collection.test.js                (PROVIDED)
```

## How to Run and Test

**Opening the Terminal**:

- Click the Menu Path in the top left-hand corner.
- Click Terminal → New Terminal

Install dependencies and start the API server:

```bash
npm install
node server/server.js
```

The server runs on `https://port-3000--main--rewrap-coveting--admin.ropeshq.com`.

In a second terminal, run the Newman test collection directly:

```bash
npx newman run tests/autotrack_collection.json --env-var "baseUrl=https://port-3000--main--rewrap-coveting--admin.ropeshq.com"
```

Or run the full Jest test suite:

```bash
npm test
```

> Ropes does not score based on test cases passed — we just provide them to help you validate incremental progress.

## [REQUIRED] Your Tasks

### Coding Task: Complete the Newman Test Collection

The [tests/autotrack_collection.json](tests/autotrack_collection.json) file contains a Postman collection with three API requests. One request has an empty test script and one has a broken assertion. Complete both test scripts so they validate the API responses correctly.

The following endpoints are exposed by the API:

- `POST /tasks` — creates a new task; returns `201` with `{ id, title, status }`
- `GET /tasks` — returns `200` with an array of task objects
- `GET /tasks/:id` — returns `200` with a single task object, or `404` when the task does not exist

Requirements:
- For **Get All Tasks**: assert the correct HTTP status code and that the response body is an array
- For **Get Task Not Found**: fix the broken assertions so they validate the correct status code and that the error response contains a `message` field

### Written Questions

Answer the following questions in [QUESTIONS.md](QUESTIONS.md).

**Question 1 — Selenium WebDriver**

A teammate shares the following Selenium test:

```java
@Test
public void testCheckout() {
    driver.findElement(By.xpath("//div[3]/ul/li[2]/button")).click();
    Thread.sleep(2000);
    driver.findElement(By.xpath("//form/input[1]")).sendKeys("John Doe");
    driver.findElement(By.xpath("//form/input[2]")).sendKeys("4111111111111111");
    driver.findElement(By.xpath("//div[5]/button")).click();
    Assert.assertTrue(driver.findElement(By.xpath("//div/p[1]")).getText().contains("confirmed"));
}
```

Describe what makes this test brittle and hard to maintain. How would you refactor it using the Page Object Model (POM) pattern to improve reliability and readability?

**Question 2 — Agentic AI**

Your team is evaluating an AI-assisted testing tool to reduce maintenance overhead as the application grows. Describe how you would use an Agentic AI tool to detect and suggest fixes for tests that break due to minor UI or API changes (sometimes called "self-healing" automation). What are the key benefits, and what risks or limitations would you communicate to your team?

### Sample Inputs and Outputs

**POST /tasks** with body `{ "title": "Write test plan" }`:
```json
{ "id": 1, "title": "Write test plan", "status": "open" }
```
Status: `201 Created`

**GET /tasks/:id** with a non-existent ID:
```json
{ "message": "Task not found" }
```
Status: `404 Not Found`
