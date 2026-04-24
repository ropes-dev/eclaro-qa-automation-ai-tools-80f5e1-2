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

One of the things that makes this test brittle hard to maintain is that it uses specific XPath to find the element and once the values of these XPaths change it will cause a failed script since the script won't be able to find the element. I would suggest using element IDs and functions like findElementById instead of by xpath.
---

## Question 2 — Agentic AI

Your team is evaluating an AI-assisted testing tool to reduce maintenance overhead as the application grows. Describe how you would use an Agentic AI tool to detect and suggest fixes for tests that break due to minor UI or API changes (sometimes called "self-healing" automation). What are the key benefits, and what risks or limitations would you communicate to your team?

**Answer:**

One of the benefits is that it uses POM and has centrlized chnges that can change multiple scripts at once. One of the risks of using Agentic AI, just like mentioned is the "self-healed" locators become too dynamic nd would silently interact with wrong elements. 