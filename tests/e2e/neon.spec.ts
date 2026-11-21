import { expect, test } from "@playwright/test";
import { loadEnvConfig } from "@next/env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../lib/generated/prisma/client";

loadEnvConfig(process.cwd());
const db = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 15000,
  }),
});

test("signup and login persist real users, sessions, and board data in Neon", async ({
  page,
}) => {
  const email = `neon-e2e-${crypto.randomUUID()}@example.com`;
  const password = `Test-${crypto.randomUUID()}!`;
  try {
    await page.goto("/Board");
    await expect(page).toHaveURL(/\/login/);
    await page
      .context()
      .addCookies([
        { name: "session", value: "forged", domain: "localhost", path: "/" },
      ]);
    await page.goto("/Board");
    await expect(page).toHaveURL(/\/login/);
    await page.goto("/signup?continue=%2FBoard");
    await page.locator("#name").fill("Neon Test");
    await page.locator("#signup-email").fill(email);
    await page.locator("#signup-password").fill(password);
    await page.locator("#confirm-password").fill(password);
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/Board$/, { timeout: 30000 });
    await expect(page.getByRole("heading", { name: "Job Hunt" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Wish List" }),
    ).toBeVisible();
    const user = await db.user.findUniqueOrThrow({
      where: { email },
      include: {
        accounts: true,
        sessions: true,
        boards: { include: { columns: true } },
      },
    });
    expect(user.sessions).toHaveLength(1);
    expect(user.accounts[0].password).toBeTruthy();
    expect(user.accounts[0].password).not.toBe(password);
    expect(user.boards[0].columns).toHaveLength(5);
    await db.jobApplication.create({
      data: {
        boardId: user.boards[0].id,
        columnId: user.boards[0].columns[0].id,
        company: "Neon E2E",
        position: "Persistent PostgreSQL read",
        order: 0,
      },
    });
    await page.reload();
    await expect(page.getByText("Neon E2E", { exact: true })).toBeVisible();
    const other = await page.context().browser()!.newContext();
    try {
      const response = await other.request.post(
        "http://localhost:3000/api/auth/login",
        {
          data: { email, password: "incorrect-password" },
          headers: { origin: "http://localhost:3000" },
        },
      );
      expect(response.status()).toBe(401);
    } finally {
      await other.close();
    }
    const signOut = await page.request.post("/api/auth/sign-out", {
      data: {},
      headers: { origin: "http://localhost:3000" },
    });
    expect(signOut.ok()).toBeTruthy();
    await page.goto("/Board");
    await expect(page).toHaveURL(/\/login/);
    await page.locator("#email").fill(email);
    await page.locator("#password").fill(password);
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/Board$/, { timeout: 30000 });
    await expect(page.getByText("Neon E2E", { exact: true })).toBeVisible();
    console.log(
      "PASS: browser signup → Neon user/account/session/5 columns → persisted board read → sign-out → password login",
    );
  } finally {
    await db.user.deleteMany({ where: { email } });
    await db.$disconnect();
  }
});
