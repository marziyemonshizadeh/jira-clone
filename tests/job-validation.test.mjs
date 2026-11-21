import assert from "node:assert/strict";
import test from "node:test";
import { createJobSchema, updateJobSchema } from "../lib/job-validation.ts";

test("job input validates required fields, URLs, and ordering", () => {
  const valid = {
    company: " Neon ",
    position: "Engineer",
    boardId: "board",
    columnId: "column",
  };
  assert.equal(createJobSchema.parse(valid).company, "Neon");
  assert.equal(
    createJobSchema.safeParse({ ...valid, company: " " }).success,
    false,
  );
  assert.equal(
    createJobSchema.safeParse({ ...valid, jobUrl: "javascript:alert(1)" })
      .success,
    false,
  );
  assert.equal(updateJobSchema.safeParse({ order: -1 }).success, false);
  assert.equal(updateJobSchema.safeParse({ order: 1.5 }).success, false);
});
