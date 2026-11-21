// import "server-only";
// import { getDb } from "../db";
// import { createJobSchema, updateJobSchema } from "../job-validation";
// import type { Prisma } from "../generated/prisma/client";

// async function lockBoard(
//   tx: Prisma.TransactionClient,
//   boardId: string,
//   userId: string,
// ) {
//   const boards = await tx.$queryRaw<{ id: string }[]>`
//     SELECT id FROM "Board" WHERE id = ${boardId} AND "userId" = ${userId} FOR UPDATE
//   `;
//   if (!boards.length) throw new Error("Board not found");
// }

// export function createJobForUser(userId: string, input: unknown) {
//   const data = createJobSchema.parse(input);
//   return getDb().$transaction(async (tx) => {
//     await lockBoard(tx, data.boardId, userId);
//     const column = await tx.column.findFirst({
//       where: { id: data.columnId, boardId: data.boardId },
//     });
//     if (!column) throw new Error("Column not found");
//     const last = await tx.jobApplication.findFirst({
//       where: { columnId: column.id },
//       orderBy: { order: "desc" },
//       select: { order: true },
//     });
//     return tx.jobApplication.create({
//       data: { ...data, order: last ? last.order + 100 : 0 },
//     });
//   });
// }

// export function updateJobForUser(userId: string, id: string, input: unknown) {
//   const updates = updateJobSchema.parse(input);
//   return getDb().$transaction(async (tx) => {
//     const found = await tx.jobApplication.findFirst({
//       where: { id, board: { userId } },
//       select: { boardId: true },
//     });
//     if (!found) throw new Error("Job application not found");
//     await lockBoard(tx, found.boardId, userId);
//     const job = await tx.jobApplication.findUniqueOrThrow({ where: { id } });
//     const { columnId = job.columnId, order, ...fields } = updates;
//     const target = await tx.column.findFirst({
//       where: { id: columnId, boardId: job.boardId },
//     });
//     if (!target) throw new Error("Column not found");
//     if (columnId === job.columnId && order === undefined) {
//       return tx.jobApplication.update({ where: { id }, data: fields });
//     }
//     const siblings = await tx.jobApplication.findMany({
//       where: { columnId, id: { not: id } },
//       orderBy: [{ order: "asc" }, { id: "asc" }],
//       select: { id: true },
//     });
//     const index = Math.min(order ?? siblings.length, siblings.length);
//     siblings.splice(index, 0, { id });
//     for (const [position, sibling] of siblings.entries()) {
//       await tx.jobApplication.update({
//         where: { id: sibling.id },
//         data:
//           sibling.id === id
//             ? { ...fields, columnId, order: position * 100 }
//             : { order: position * 100 },
//       });
//     }
//     if (columnId !== job.columnId) {
//       const remaining = await tx.jobApplication.findMany({
//         where: { columnId: job.columnId },
//         orderBy: [{ order: "asc" }, { id: "asc" }],
//         select: { id: true },
//       });
//       for (const [position, sibling] of remaining.entries()) {
//         await tx.jobApplication.update({
//           where: { id: sibling.id },
//           data: { order: position * 100 },
//         });
//       }
//     }
//     return tx.jobApplication.findUniqueOrThrow({ where: { id } });
//   });
// }

// export function deleteJobForUser(userId: string, id: string) {
//   return getDb().$transaction(async (tx) => {
//     const job = await tx.jobApplication.findFirst({
//       where: { id, board: { userId } },
//       select: { boardId: true },
//     });
//     if (!job) throw new Error("Job application not found");
//     await lockBoard(tx, job.boardId, userId);
//     await tx.jobApplication.delete({ where: { id } });
//   });
// }
