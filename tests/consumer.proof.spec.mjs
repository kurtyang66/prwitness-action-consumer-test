import { proofTest as test, expect } from "@prwitness/playwright";

test("Open consumer page", { tag: "@proof" }, async ({ page, proof }) => {
  await proof.requirements([
    "Consumer page renders on the base and head revisions",
  ]);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /PRWitness consumer/i }),
  ).toBeVisible();
  await proof.capture("consumer-page");
});
