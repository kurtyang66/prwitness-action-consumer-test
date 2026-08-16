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

test("HOLD forced failure", { tag: "@proof" }, async ({ page, proof }) => {
  await proof.requirements(["A deliberately failing flow preserves evidence."]);
  await page.goto("/");
  await proof.capture("hold-before-failure");
  await expect(page.getByRole("heading", { name: "This heading is absent" })).toBeVisible();
});
