# Flawed Assertions: Debugging a QA Automation Suite

## Overview

MedBook is a healthcare appointment scheduling platform. A QA engineer left behind a Newman test collection for the appointments API, but several of the assertions are incorrect — they pass when they should fail and miss critical validations entirely. Your task is to find and fix the broken assertions, then answer two written questions about test automation strategy and AI-assisted tooling.

## File Structure

```
./
├── README.md                     (provided)
├── QUESTIONS.md                  (edit this)
├── package.json                  (provided)
├── .gitignore                    (provided)
├── server/
│   └── server.js                 (provided — do not modify)
└── tests/
    └── medbook_collection.json   (edit this)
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

The server runs on `https://port-3000--main--WORKSPACENAME--admin.ROPESBASEDOMAIN`.

Run the Newman collection in a second terminal:

```bash
npx newman run tests/medbook_collection.json --env-var "baseUrl=http://localhost:3000"
```

> Ropes does not score based on test cases passed — we just provide them to help you validate incremental progress.

## [REQUIRED] Your Tasks

### Coding Task: Fix the Broken Test Collection

The `tests/medbook_collection.json` collection has three requests. Each has test scripts, but the assertions contain bugs: wrong expected values, incorrect field names, or missing validations for error cases.

The API exposes:

- `POST /appointments` — books an appointment; returns `201` with `{ id, patientName, date, doctor, status }`
- `GET /appointments/:id` — returns `200` with appointment details, or `404` if not found
- `DELETE /appointments/:id` — cancels an appointment; returns `200` with `{ message: "Appointment cancelled" }`, or `404` if not found

Requirements:
- Correct the status code assertions where they are wrong
- Fix field name and value assertions to match the actual API contract
- Ensure the `404` path for both `GET` and `DELETE` is properly validated

### Written Questions

Answer the following questions in [QUESTIONS.md](QUESTIONS.md).

**Question 1 — Selenium WebDriver**

Consider the following Selenium helper method used across multiple tests:

```python
def select_appointment_slot(driver, day, time):
    calendar = driver.find_element(By.CLASS_NAME, "calendar-grid")
    day_cell = calendar.find_element(By.XPATH, f"//td[text()='{day}']")
    day_cell.click()
    time_slot = driver.find_element(By.XPATH, f"//li[text()='{time}']")
    time_slot.click()
```

This method causes intermittent failures in CI. Explain what is likely causing the flakiness and describe how you would refactor it — including any Page Component Object Model (PCOM) patterns or explicit wait strategies — to make it stable and reusable.

**Question 2 — Agentic AI**

Your team is piloting an Agentic AI tool that monitors test execution results and automatically suggests updates to test scripts when failures are caused by changed selectors or modified API response shapes. Describe how you would evaluate whether this tool is delivering value in practice. What metrics would you track, and what guardrails would you put in place to ensure the AI's suggested changes don't silently lower test quality?

### Sample Inputs and Outputs

**POST /appointments** with body `{ "patientName": "Sara Lee", "date": "2026-05-01", "doctor": "Dr. Patel" }`:
```json
{ "id": 1, "patientName": "Sara Lee", "date": "2026-05-01", "doctor": "Dr. Patel", "status": "scheduled" }
```
Status: `201 Created`

**DELETE /appointments/999** (non-existent):
```json
{ "message": "Appointment not found" }
```
Status: `404 Not Found`
