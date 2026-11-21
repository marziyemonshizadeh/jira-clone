// import assert from "node:assert/strict";
// import test from "node:test";
// import { loadEnvConfig } from "@next/env";

// loadEnvConfig(process.cwd());

// test("Neon transactions enforce board ownership, column boundaries, and ordering", async () => {
//   const { getDb } = await import("../lib/db.ts");
//   const { initializeUserBoard } = await import("../lib/init-user-board.ts");
//   const { createJobForUser, updateJobForUser, deleteJobForUser } =
//     await import("../lib/services/job-applications.ts");
//   const db = getDb();
//   const ids = [crypto.randomUUID(), crypto.randomUUID()];
//   try {
//     await db.user.createMany({
//       data: ids.map((id) => ({
//         id,
//         name: "Integration Test",
//         email: `${id}@example.com`,
//       })),
//     });
//     const [board, other] = await Promise.all(ids.map(initializeUserBoard));
//     const columns = await db.column.findMany({
//       where: { boardId: board.id },
//       orderBy: { order: "asc" },
//     });
//     const otherColumn = await db.column.findFirstOrThrow({
//       where: { boardId: other.id },
//     });
//     const input = {
//       company: "Neon",
//       position: "Engineer",
//       boardId: board.id,
//       columnId: columns[0].id,
//     };
//     const [a, b] = await Promise.all([
//       createJobForUser(ids[0], input),
//       createJobForUser(ids[0], input),
//     ]);
//     assert.deepEqual(
//       [a.order, b.order].sort((a, b) => a - b),
//       [0, 100],
//     );
//     await assert.rejects(createJobForUser(ids[1], input), /Board not found/);
//     await assert.rejects(
//       updateJobForUser(ids[1], a.id, { company: "Intruder" }),
//       /not found/,
//     );
//     await assert.rejects(deleteJobForUser(ids[1], a.id), /not found/);
//     await assert.rejects(
//       updateJobForUser(ids[0], a.id, { columnId: otherColumn.id }),
//       /Column not found/,
//     );
//     assert.equal(
//       (await db.jobApplication.findUniqueOrThrow({ where: { id: a.id } }))
//         .columnId,
//       columns[0].id,
//     );
//     await updateJobForUser(ids[0], a.id, { columnId: columns[1].id, order: 0 });
//     await updateJobForUser(ids[0], b.id, { columnId: columns[1].id, order: 0 });
//     const moved = await db.jobApplication.findMany({
//       where: { columnId: columns[1].id },
//       orderBy: { order: "asc" },
//     });
//     assert.deepEqual(
//       moved.map(({ id, order }) => ({ id, order })),
//       [
//         { id: b.id, order: 0 },
//         { id: a.id, order: 100 },
//       ],
//     );
//     await deleteJobForUser(ids[0], a.id);
//     assert.equal(await db.jobApplication.count({ where: { id: a.id } }), 0);
//     console.log(
//       "PASS: Neon create/update/delete, concurrent ordering, transaction rollback, cross-user/cross-board denial",
//     );
//   } finally {
//     await db.user.deleteMany({ where: { id: { in: ids } } });
//     await db.$disconnect();
//   }
// });
