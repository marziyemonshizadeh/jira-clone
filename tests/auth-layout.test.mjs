import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

test("the auth layout does not nest document elements inside the root layout", () => {
  const source = ts.createSourceFile(
    "layout.tsx",
    readFileSync(new URL("../app/(Auth)/layout.tsx", import.meta.url), "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const documentElements = [];

  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(source);
      if (tag === "html" || tag === "body") {
        documentElements.push(tag);
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  assert.deepEqual(documentElements, [], "Only the root layout owns html/body");
});
