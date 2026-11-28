

export default async function BoardPage() {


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
