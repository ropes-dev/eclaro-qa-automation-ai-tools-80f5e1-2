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

[Write answer here, double click here to edit]

---

## Question 2 — Agentic AI

Your team is evaluating an AI-assisted testing tool to reduce maintenance overhead as the application grows. Describe how you would use an Agentic AI tool to detect and suggest fixes for tests that break due to minor UI or API changes (sometimes called "self-healing" automation). What are the key benefits, and what risks or limitations would you communicate to your team?

**Answer:**

[Write answer here, double click here to edit]
