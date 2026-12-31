import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("filters products by category", async ({ page }) => {
  const productCards = page.locator("#products article");

  await expect(productCards).toHaveCount(6);
  await page.getByRole("button", { name: "کلاسیک" }).click();
  await expect(productCards).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "تخت باکس مدل کلاسیک" })).toBeVisible();
});

test("searches products and recovers from an empty result", async ({ page }) => {
  const search = page.getByRole("searchbox", { name: "جستجوی مدل‌های تخت باکس" });
  const productCards = page.locator("#products article");

  await search.fill("لمسه");
  await expect(productCards).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "تخت باکس مدل لمسه" })).toBeVisible();

  await search.fill("مدل ناموجود");
  await expect(page.getByText("مدلی با این مشخصات پیدا نشد.")).toBeVisible();
  await page.getByRole("button", { name: "نمایش همه مدل‌ها" }).click();
  await expect(productCards).toHaveCount(6);
});

test("opens and closes product details", async ({ page }) => {
  await page.getByRole("button", { name: "مشاهده جزئیات و سفارش" }).first().click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "تخت باکس مدل کلاسیک" })).toBeVisible();
  await dialog.getByRole("button", { name: "بستن جزئیات" }).click();
  await expect(dialog).toBeHidden();
});
