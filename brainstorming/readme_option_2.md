# Unvalidated Endpoints: Extending API Test Coverage

## Overview

ShipFast is a logistics platform that tracks package movements through a REST API. A partial Newman collection exists for the core endpoints but is missing test assertions for error handling and schema validation. Your role is to extend the test collection to close these gaps, then answer two written questions about strategic automation decisions in a QA engineering role.

## File Structure

```
./
├── README.md                    (provided)
├── QUESTIONS.md                 (edit this)
├── package.json                 (provided)
├── .gitignore                   (provided)
├── server/
│   └── server.js                (provided — do not modify)
└── tests/
    └── shipfast_collection.json (edit this)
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

In a second terminal, execute the collection:

```bash
npx newman run tests/shipfast_collection.json --env-var "baseUrl=http://localhost:3000"
```

> Ropes does not score based on test cases passed — we just provide them to help you validate incremental progress.

## [REQUIRED] Your Tasks

### Coding Task: Add Missing Test Assertions

The `tests/shipfast_collection.json` collection has three requests: two have partial assertions (status code only) and one is completely untested. Extend the test scripts to provide thorough validation.

The API exposes:

- `POST /shipments` — creates a shipment; returns `201` with `{ id, trackingNumber, status, destination }`
- `GET /shipments/:trackingNumber` — returns `200` with shipment details, or `404` if not found
- `PATCH /shipments/:trackingNumber/status` — updates status; returns `200` with updated object, or `400` if the status value is invalid

Requirements:
- Validate response body fields and their data types for all success responses
- Assert that `404` and `400` responses include a descriptive `error` field
- Verify that updating status to an invalid value returns the correct error response

### Written Questions

Answer the following questions in [QUESTIONS.md](QUESTIONS.md).

**Question 1 — Selenium WebDriver**

A regression suite for a shipping dashboard contains 40 Selenium tests. After a UI redesign, 15 tests fail due to locator changes, even though the underlying functionality hasn't changed. Describe the framework design practices and locator strategies you would put in place going forward to minimise this type of regression breakage.

**Question 2 — Agentic AI**

A product manager asks why your team cannot simply use an AI tool to auto-generate all test cases for a newly built module instead of writing them manually. Write a concise response that acknowledges the value of AI-assisted test generation while also explaining its limitations and the conditions under which manually authored tests remain essential.

### Sample Inputs and Outputs

**POST /shipments** with body `{ "destination": "Austin, TX" }`:
```json
{ "id": 4, "trackingNumber": "SHP-0004", "status": "pending", "destination": "Austin, TX" }
```
Status: `201 Created`

**PATCH /shipments/SHP-0004/status** with body `{ "status": "InvalidState" }`:
```json
{ "error": "Invalid status value" }
```
Status: `400 Bad Request`
