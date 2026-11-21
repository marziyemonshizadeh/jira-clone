import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

test("Prisma generates the client without existing output or database credentials", (t) => {
  const directory = mkdtempSync(join(tmpdir(), "jira-prisma-generation-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, "prisma"));
  const schema = join(directory, "prisma/schema.prisma");
  copyFileSync(new URL("../prisma/schema.prisma", import.meta.url), schema);

  const env = { ...process.env };
  delete env.DATABASE_URL;
  delete env.DATABASE_URL_UNPOOLED;

  const result = spawnSync(
    process.execPath,
    [
      fileURLToPath(
        new URL("../node_modules/prisma/build/index.js", import.meta.url),
      ),
      "generate",
      "--config",
      fileURLToPath(new URL("../prisma.config.ts", import.meta.url)),
      "--schema",
      schema,
    ],
    { cwd: directory, env, encoding: "utf8", timeout: 30_000 },
  );

  assert.ifError(result.error);
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.ok(existsSync(join(directory, "lib/generated/prisma/client.ts")));
});
