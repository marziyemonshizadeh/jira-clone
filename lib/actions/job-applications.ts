// "use server";

// import { revalidatePath } from "next/cache";
// import { getSession } from "../auth/auth";
// import {
//   createJobForUser,
//   updateJobForUser,
//   deleteJobForUser,
// } from "../services/job-applications";
// import type {
//   JobApplicationData,
//   JobApplicationUpdates,
// } from "../job-validation";

// export async function createJobApplication(data: JobApplicationData) {
//   const session = await getSession();
//   if (!session?.user) return { error: "Unauthorized" };
//   try {
//     const job = await createJobForUser(session.user.id, data);
//     revalidatePath("/Board");
//     return { data: { ...job, _id: job.id } };
//   } catch {
//     return { error: "Unable to create job application" };
//   }
// }

// export async function updateJobApplication(
//   id: string,
//   updates: JobApplicationUpdates,
// ) {
//   const session = await getSession();
//   if (!session?.user) return { error: "Unauthorized" };
//   try {
//     const job = await updateJobForUser(session.user.id, id, updates);
//     revalidatePath("/Board");
//     return { data: { ...job, _id: job.id } };
//   } catch {
//     return { error: "Unable to update job application" };
//   }
// }

// export async function deleteJobApplication(id: string) {
//   const session = await getSession();
//   if (!session?.user) return { error: "Unauthorized" };
//   try {
//     await deleteJobForUser(session.user.id, id);
//     revalidatePath("/Board");
//     return { success: true };
//   } catch {
//     return { error: "Unable to delete job application" };
//   }
// }
