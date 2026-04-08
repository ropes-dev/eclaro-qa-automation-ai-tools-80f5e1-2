# Selected README Specification

## Selection: Option 1 — "Broken Builds, Missing Checks: Repairing an API Test Suite"

### Assessment Context
- **Required Skills**: Selenium WebDriver (relevance 9), Postman (relevance 7), Agentic AI (relevance 6)
- **Assessment Type**: PRIMARILY_WRITTEN
- **Scope Budget**: ~12-18 lines implementation, 2 written questions

---

## Why Option 1 Was Selected

### 1. Optimal Scope Alignment (Score: 9/10)
The coding task has the tightest scope fit for PRIMARILY_WRITTEN assessments. Candidates complete three Newman test scripts by adding assertions to validate status codes, response fields, and error messages. This is clearly bounded work (estimated 10-18 lines of JSON test script logic) with no ambiguity about what "complete" means.

**Comparison**: Options 2 and 3 use language like "thorough validation" and "debug/fix," which could expand scope unpredictably. Option 1's "complete all test scripts" is unambiguous.

### 2. Highest Selenium WebDriver Relevance (Score: 9/10)
Question 1 directly addresses the Page Object Model (POM) pattern, mapping to Selenium WebDriver's high relevance score of 9 in the matrix. The question is concrete: candidates must explain what makes the given test brittle (magic XPaths, hard waits, brittle selectors) and describe how POM refactoring would improve it.

**Comparison**: Option 2 focuses on regression prevention after UI redesign (broader locator strategy topic). Option 3 addresses wait strategies and flakiness (related but less directly POM-focused).

### 3. Clear Agentic AI Framing (Score: 9/10)
Question 2 introduces "self-healing automation" as a clear concept. Candidates can discuss how an AI tool would detect broken selectors/API changes, suggest fixes, and weigh benefits against risks (e.g., silently lowering test quality). This is accessible without requiring complex metrics evaluation.

**Comparison**: Option 2's AI question is similarly clear on generation limits. Option 3's question asks candidates to define evaluation metrics and guardrails, which is more open-ended and exploratory.

### 4. Balanced Postman Contribution (Score: 9/10)
The coding task appropriately emphasizes Postman/Newman assertions as the implementation modality. Candidates work within JSON test scripts to write assertions—neither trivial nor complex. This aligns with Postman's relevance score of 7 and CODING modality designation.

**Comparison**: All three options use similar Newman tasks, but Option 1's "complete" framing is cleanest for scope control.

### 5. Superior Task Clarity (Score: 9/10)
Every instruction in Option 1 is specific:
- "Complete all test scripts" (not "extend" or "fix")
- Three endpoints with clear contract documentation
- Explicit requirements: validate status, fields, error messages
- Sample inputs/outputs remove guesswork

**Comparison**: Options 2 and 3 require candidates to infer scope from context (extending existing, debugging hidden bugs).

### 6. Hybrid Assessment Type Fit (Score: 9/10)
This is the clearest PRIMARILY_WRITTEN option. The emphasis is on written analysis of Selenium and AI strategy (2 questions), while coding is lightweight and self-contained. The balance reflects the PRIMARILY_WRITTEN designation.

---

## Final Scores

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Matrix Alignment | 9 | 8 | 8 |
| Feasibility | 9 | 7 | 7 |
| **Total** | **18/20** | **15/20** | **15/20** |

---

## Deliverable

The winning README has been copied to `/home/admin/problem-creation/brainstorming/README.md`.
