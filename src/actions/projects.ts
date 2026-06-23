"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { ProjectWithArtifacts, Project } from "@/types";

async function syncUser() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const clerkUser = await currentUser();
  if (!clerkUser) redirect("/sign-in");

  const email = clerkUser.emailAddresses[0]?.emailAddress ?? "";

  await prisma.user.upsert({
    where: { id: userId },
    update: { email },
    create: { id: userId, email },
  });

  return userId;
}

export async function createProject(formData: FormData): Promise<never> {
  const userId = await syncUser();

  const title = (formData.get("title") as string | null)?.trim();
  const description = (formData.get("description") as string | null)?.trim();

  if (!title || !description) {
    throw new Error("Title and description are required.");
  }

  const project = await prisma.project.create({
    data: { title, description, userId },
  });

  redirect(`/dashboard/projects/${project.id}`);
}

export async function getUserProjects(): Promise<Project[]> {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  return prisma.project.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProject(id: string): Promise<ProjectWithArtifacts> {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const project = await prisma.project.findUnique({
    where: { id },
    include: { artifacts: { orderBy: { createdAt: "desc" } } },
  });

  if (!project || project.userId !== userId) redirect("/dashboard");

  return project;
}
