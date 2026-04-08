# README Option Evaluation and Selection

## Assessment Context
- **Required Skills**: Selenium WebDriver, Postman, Agentic AI
- **Assessment Type**: PRIMARILY_WRITTEN
- **Scope Budget**: ~12-18 lines of implementation code, 2 written questions maximum
- **Skill Relevance Matrix**:
  - Selenium WebDriver: Relevance 9 (NOT_SUPPORTED for code, WRITTEN format required)
  - Postman: Relevance 7 (SUPPORTED for code, CODING format)
  - Agentic AI: Relevance 6 (NOT_SUPPORTED for code, WRITTEN format required)

---

## Option Summaries

### Option 1: "Broken Builds, Missing Checks: Repairing an API Test Suite" (AutoTrack Pro)
This option presents a Newman test collection task where candidates complete three API requests by adding test assertions to the Postman collection JSON. The context is a task management platform with straightforward endpoints (POST /tasks, GET /tasks, GET /tasks/:id). Two written questions ask about Selenium WebDriver POM patterns and Agentic AI self-healing test automation concepts.

The coding task is well-scoped: candidates edit existing test scripts within the collection to validate status codes, response fields, and error messages. The written questions directly target high-relevance skills (Selenium at 9, Agentic AI at 6) without requiring multi-part responses.

### Option 2: "Unvalidated Endpoints: Extending API Test Coverage" (ShipFast)
This option asks candidates to extend a Newman collection for a logistics platform by adding missing assertions to three requests. The scope includes validating response body fields, data types, error handling (404, 400 responses), and status updates. The written questions address Selenium WebDriver locator strategies after a UI redesign and AI-assisted test generation limitations.

The coding task appears more involved than Option 1, asking for "thorough validation" across three requests with schema validation and error field assertions. The written questions are well-targeted but potentially broader in scope (40-test regression suite context).

### Option 3: "Flawed Assertions: Debugging a QA Automation Suite" (MedBook)
This option frames the coding task as debugging and fixing broken assertions in an existing Newman collection for an appointments API. The scenario involves finding incorrect assertions that pass when they should fail. Written questions address Selenium WebDriver wait strategies and a complex scenario around AI tool evaluation with metrics tracking.

This option emphasizes a debugging/fixing narrative rather than building new assertions. The written questions are more exploratory (evaluation metrics for AI tools) and the Selenium question includes a Python code snippet with wait strategy framing, potentially requiring deeper refactoring discussion.

---

## Detailed Scoring

### Option 1: AutoTrack Pro

**Matrix Alignment (1-10): 9/10**
- Covers all three required skills: Postman coding task, Selenium WebDriver written question, Agentic AI written question
- Selenium question directly addresses POM pattern (Page Object Model) at high relevance (9/10 matrix)
- Agentic AI question addresses self-healing automation (highly relevant to AI in testing)
- Written questions are single-part and targeted
- Postman task is appropriately scoped as coding modality

**Feasibility (1-10): 9/10**
- Coding task scope is minimal: candidates add test assertions to three requests (likely 10-18 lines of JSON test script logic)
- Two written questions meet the PRIMARILY_WRITTEN budget perfectly
- Well within scope_budget for PRIMARILY_WRITTEN: ~12-18 lines implementation code + 2 written questions
- Boilerplate (server, package.json) provided, reducing candidate burden
- Clear endpoint descriptions allow candidates to write focused assertions without research

**Total Option 1: 18/20**

---

### Option 2: ShipFast

**Matrix Alignment (1-10): 8/10**
- Covers all three required skills appropriately
- Postman coding task is present with clear requirements (schema validation, error handling)
- Selenium question targets locator strategies and regression prevention (relevant but broader than POM)
- Agentic AI question addresses test generation limitations (relevant but more abstract)
- Written questions are single-part and appropriately framed

**Feasibility (1-10): 7/10**
- Coding task scope appears slightly expanded: "Add Missing Test Assertions" to three requests with schema validation requirement
- The phrase "thorough validation" and requirement for "data types" validation suggests more than 18 lines of script logic
- Error handling across multiple HTTP status codes (404, 400) adds complexity beyond simple assertions
- Still within reasonable bounds but trending toward upper end of budget
- PCOM/wait strategy discussion context suggests candidates may need deeper investigation to fully address question

**Total Option 2: 15/20**

---

### Option 3: MedBook

**Matrix Alignment (1-10): 8/10**
- Covers all three required skills
- Postman coding task is present (fix broken assertions)
- Selenium question includes Python code snippet and addresses wait strategies (relevant but somewhat tangential to core POM/maintainability)
- Agentic AI question addresses tool evaluation and guardrails (important but complex; requires thinking about metrics)
- Written questions are technically single-part but exploratory in nature

**Feasibility (1-10): 7/10**
- Coding task framed as "debugging" rather than building: candidates must identify and fix broken assertions
- The requirement to "correct the status code assertions where they are wrong" and "fix field name and value assertions" is less clear in scope than building new assertions
- Potential for variable implementation depending on how many bugs exist in the boilerplate
- Agentic AI question asks for evaluation metrics and guardrails, which is more open-ended and could expand response length
- Python code snippet in Selenium question (vs. Java in Option 1) represents a shift in language modality for the written question example

**Total Option 3: 15/20**

---

## Comparative Analysis

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Skill Coverage | All three, well-balanced | All three, balanced | All three, balanced |
| Coding Task Clarity | Very clear (complete/add) | Moderate (extend/add thorough) | Moderate (debug/fix) |
| Coding Scope | 10-18 lines | 15-25 lines | Variable (debugging) |
| Selenium Q Relevance | High (POM pattern) | Moderate (locator strategy) | Moderate (wait strategies) |
| Agentic AI Q Clarity | Clear (self-healing concept) | Clear (generation limits) | Complex (evaluation metrics) |
| Written Q Simplicity | Single-part, direct | Single-part, context-heavy | Single-part, open-ended |
| Domain Fit | Task management | Logistics | Healthcare |
| Candidate Engagement | Strong (complete suite) | Strong (extend existing) | Moderate (debug issues) |

---

## Selection Rationale

**Option 1 (AutoTrack Pro) is selected as the best README specification.**

### Key Reasons:

1. **Optimal Scope Alignment**: The coding task (completing three test scripts) precisely aligns with the 12-18 lines implementation budget for PRIMARILY_WRITTEN assessments. Candidates add assertions to empty test scripts, ensuring a bounded implementation effort.

2. **Highest Selenium Relevance**: Question 1 directly addresses Page Object Model patterns, which maps to the Selenium WebDriver relevance score of 9 in the matrix. The question is concrete and skill-specific.

3. **Clear Agentic AI Framing**: Question 2 introduces the "self-healing" concept clearly, allowing candidates to discuss benefits and limitations without requiring complex metrics evaluation. This aligns with the relevance score of 6 for Agentic AI.

4. **Balanced Postman Contribution**: The coding task uses Newman/Postman assertions as the primary implementation modality, matching the "CODING" type for Postman (relevance 7). The task is neither trivial nor complex.

5. **Superior Task Clarity**: The phrase "complete all test scripts" is unambiguous. Candidates know exactly what is expected: add assertions to validate status codes, response fields, and error messages. In contrast, Options 2 and 3 use language that could expand scope ("thorough validation," "fix broken").

6. **Assessment Type Fit**: This is the clearest hybrid PRIMARILY_WRITTEN option. The emphasis is on written analysis of Selenium and AI strategy, while coding remains lightweight and focused on Postman.

Option 2 is strong but risks exceeding scope with "schema validation" and "data type" requirements. Option 3 introduces ambiguity with debugging (variable effort) and a more exploratory AI evaluation question.

---

## Final Selection

**Winner: Option 1 (AutoTrack Pro - "Broken Builds, Missing Checks: Repairing an API Test Suite")**

**Total Score: 18/20** (Highest among all options)
