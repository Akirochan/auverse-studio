import { test } from "node:test";
import assert from "node:assert/strict";
import { commit, createHistory, redo, undo } from "./history";
import { duplicatePanel, initialProject, removeCharacter, snap } from "./model";

test("undo and redo restore states, and tagged edits merge", () => {
  let h = createHistory(0);
  h = commit(h, 1, "typing");
  h = commit(h, 2, "typing");
  assert.equal(undo(h).present, 0);
  assert.equal(redo(undo(h)).present, 2);
});

test("duplicating a panel gives new ids", () => {
  const [a, b] = duplicatePanel(initialProject(), "p1").panels;
  assert.notEqual(a.id, b.id);
  assert.notEqual(a.messages[0].id, b.messages[0].id);
});

test("removing a character cleans up panels and keeps one member", () => {
  const next = removeCharacter(initialProject(), "a");
  assert.equal(next.panels[0].povId, "b");
  assert.equal(next.panels[0].messages.length, 1);
  assert.equal(removeCharacter(next, "b"), next);
});

test("snaps to grid", () => assert.equal(snap(31), 40));
