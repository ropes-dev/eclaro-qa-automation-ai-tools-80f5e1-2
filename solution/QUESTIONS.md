_Note: Double click HERE to edit the file_

## Question 1 — Selenium WebDriver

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

**Answer:**

This test is brittle for several reasons: all locators use positional XPath expressions (e.g. `//div[3]/ul/li[2]/button`) that break whenever the DOM structure changes, `Thread.sleep(2000)` introduces a hardcoded delay that is both slow and unreliable (too short under load, wasteful otherwise), and all element interactions are inlined in the test method with no semantic names, making intent unclear. To refactor using the Page Object Model, you would create a `CheckoutPage` class that encapsulates every locator (preferring stable attributes like `id`, `data-testid`, or semantic CSS selectors) and exposes named methods such as `addItemToCart()`, `fillCardDetails(name, number)`, and `submitOrder()`. The test method would then call those high-level methods and assert on a `isOrderConfirmed()` helper, so any future locator change only requires updating the page object rather than every test that touches the checkout flow. Explicit waits (`WebDriverWait` + `ExpectedConditions`) should replace `Thread.sleep` to wait for elements to become visible before interacting with them.

---

## Question 2 — Agentic AI

Your team is evaluating an AI-assisted testing tool to reduce maintenance overhead as the application grows. Describe how you would use an Agentic AI tool to detect and suggest fixes for tests that break due to minor UI or API changes (sometimes called "self-healing" automation). What are the key benefits, and what risks or limitations would you communicate to your team?

**Answer:**

An Agentic AI self-healing tool would work by intercepting a failing test, inspecting the current DOM snapshot or API response schema, comparing it against the locator or assertion that broke, and then proposing a corrected selector or updated assertion—potentially applying the fix automatically with a human-review step before committing. The key benefits are reduced maintenance toil (the team spends less time triaging selector drift or minor schema changes), faster feedback cycles, and surfacing patterns of instability that signal underlying product changes worth tracking. However, I would communicate several risks to the team: auto-applied fixes can silently mask real bugs if the AI heals a test that should have stayed broken, the tool's suggestions need to be reviewed so engineers still understand why tests change, AI-generated locators may be less robust than hand-crafted ones (e.g. relying on text content that also changes), and over-reliance can erode the team's own locator-writing skills over time. Self-healing is best positioned as a triage assistant that flags and proposes, not an autonomous actor that commits without review.
