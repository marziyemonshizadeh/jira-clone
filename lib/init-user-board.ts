import "server-only";
import { getDb } from "./db";

const DEFAULT_COLUMNS = [
  "Wish List",
  "Applied",
  "Interviewing",
  "Offer",
  "Rejected",
];

export function initializeUserBoard(userId: string) {
  return getDb().board.upsert({
    where: { userId_name: { userId, name: "Job Hunt" } },
    update: {},
    create: {
      name: "Job Hunt",
      userId,
      columns: {
        create: DEFAULT_COLUMNS.map((name, order) => ({ name, order })),
      },
    },
  });
}
