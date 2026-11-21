import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/auth";
import { getDb } from "@/lib/db";
import { initializeUserBoard } from "@/lib/init-user-board";

export default async function BoardPage() {
  const session = await getSession();
  // if (!session) redirect("/login?continue=%2FBoard");
  // await initializeUserBoard(session.user.id);
  // const boards = await getDb().board.findMany({
  //   where: { userId: session.user.id },
  //   select: {
  //     id: true,
  //     name: true,
  //     columns: {
  //       orderBy: { order: "asc" },
  //       select: {
  //         id: true,
  //         name: true,
  //         jobApplications: {
  //           orderBy: { order: "asc" },
  //           select: { id: true, company: true, position: true },
  //         },
  //       },
  //     },
  //   },
  // });


  return (
    <main className="space-y-6 p-6">
      {/* {boards.map((board) => (
        <section key={board.id} aria-label={board.name}>
          <h1 className="mb-4 text-2xl font-semibold">{board.name}</h1>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {board.columns.map((column) => (
              <section
                key={column.id}
                className="rounded-lg border p-4"
                aria-label={column.name}
              >
                <h2 className="mb-3 font-medium">{column.name}</h2>
                {column.jobApplications.length === 0 ? (
                  <p className="text-muted-foreground text-sm">
                    No applications yet.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {column.jobApplications.map((job) => (
                      <li key={job.id} className="rounded border p-3">
                        <p>{job.company}</p>
                        <p className="text-muted-foreground text-sm">
                          {job.position}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </section>
      ))} */}
    </main>
  );
}
