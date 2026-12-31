import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("updates the price for bed type, size and crown selection", async ({ page }) => {
  const summary = page.locator("#price-configurator aside");

  await expect(summary).toContainText(/۵۲[٬,]۶۰۰[٬,]۰۰۰ تومان/);

  await page.getByRole("button", { name: "تاج بلند (ارتفاع ۱۴۰)" }).click();
  await page.locator("#bed-fabric").selectOption("الماس");
  await expect(summary).toContainText(/۵۲[٬,]۶۰۰[٬,]۰۰۰ تومان/);

  await page.getByRole("button", { name: "تخت بدون جک" }).click();
  await page.locator("#bed-size").selectOption("180-double");
  await page.getByRole("button", { name: "بدون تاج" }).click();
  await expect(summary).toContainText(/۴۱[٬,]۰۰۰[٬,]۰۰۰ تومان/);

  await page.getByRole("button", { name: "با تاج" }).click();
  await expect(summary).toContainText(/۵۸[٬,]۸۰۰[٬,]۰۰۰ تومان/);
});

test("builds a WhatsApp inquiry with the selected configuration", async ({ page }) => {
  await page.getByRole("button", { name: "تخت بدون جک" }).click();
  await page.locator("#bed-size").selectOption("180-double");
  await page.getByRole("button", { name: "بدون تاج" }).click();
  await page.locator("#bed-fabric").selectOption("الماس");

  const inquiryLink = page.locator("#price-configurator aside a[href*='wa.me']");
  const href = await inquiryLink.getAttribute("href");
  expect(href).not.toBeNull();

  const message = new URL(href!).searchParams.get("text") ?? "";
  expect(message).toContain("نوع تخت: بدون جک");
  expect(message).toContain("ابعاد: ۱۸۰ سانتی‌متر دوقلو");
  expect(message).toContain("تاج: بدون تاج");
  expect(message).toContain("پارچه: الماس");
  expect(message).toContain("قیمت اعلام‌شده در سایت");
});
