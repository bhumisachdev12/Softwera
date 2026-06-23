"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { generateText } from "@/lib/ai";
import type { VisionContent, PrdContent, ArchitectureContent, TasksContent } from "@/types/artifacts";

export async function generateVision(projectId: string): Promise<{ error?: string }> {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project || project.userId !== userId) return { error: "Project not found." };

  const existing = await prisma.artifact.findFirst({
    where: { projectId, agent: "CEO" },
  });
  if (existing) return { error: "Vision already generated." };

  const prompt = `You are the CEO of a software company. A founder has brought you this idea:

Project: ${project.title}
Description: ${project.description}

Your job is to define the strategic foundation for this software product.

Respond with ONLY a valid JSON object — no markdown, no explanation, no code fences — in this exact shape:
{
  "type": "VISION",
  "vision": "A single inspiring sentence describing the future this product creates.",
  "mission": "A single clear sentence describing what the product does and for whom.",
  "targetAudience": "2-3 sentences describing the primary users: who they are, their pain, and why they need this.",
  "valueProposition": "2-3 sentences explaining the unique value this product delivers over alternatives.",
  "successMetrics": [
    "Metric 1 — specific and measurable",
    "Metric 2 — specific and measurable",
    "Metric 3 — specific and measurable",
    "Metric 4 — specific and measurable",
    "Metric 5 — specific and measurable"
  ]
}`;

  let content: VisionContent;
  try {
    const raw = await generateText(prompt);
    content = JSON.parse(raw) as VisionContent;
  } catch (err) {
    const msg = err instanceof Error ? err.message : null;
    return { error: msg ?? "Failed to generate vision. Please try again." };
  }

  await prisma.artifact.create({
    data: {
      projectId,
      agent: "CEO",
      title: "Company Vision",
      content: JSON.stringify(content),
    },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
  return {};
}

export async function generatePrd(projectId: string): Promise<{ error?: string }> {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project || project.userId !== userId) return { error: "Project not found." };

  const existingPrd = await prisma.artifact.findFirst({
    where: { projectId, agent: "PM" },
  });
  if (existingPrd) return { error: "PRD already generated." };

  const visionArtifact = await prisma.artifact.findFirst({
    where: { projectId, agent: "CEO" },
  });
  if (!visionArtifact) return { error: "Generate the Vision first." };

  let visionContent: VisionContent;
  try {
    visionContent = JSON.parse(visionArtifact.content) as VisionContent;
  } catch {
    return { error: "Vision artifact is malformed." };
  }

  const prompt = `You are the Product Manager of a software company. The CEO has defined the vision. Now you must write a detailed Product Requirements Document (PRD).

Project: ${project.title}
Description: ${project.description}

CEO Vision:
- Vision: ${visionContent.vision}
- Mission: ${visionContent.mission}
- Target Audience: ${visionContent.targetAudience}
- Value Proposition: ${visionContent.valueProposition}
- Success Metrics: ${visionContent.successMetrics.join("; ")}

Respond with ONLY a valid JSON object — no markdown, no explanation, no code fences — in this exact shape:
{
  "type": "PRD",
  "problemStatement": "3-4 sentences clearly defining the core problem this product solves and why existing solutions fail.",
  "userPersonas": [
    {
      "name": "Persona name (e.g. Sarah the Startup Founder)",
      "role": "Their job title or role",
      "painPoints": ["Pain point 1", "Pain point 2", "Pain point 3"],
      "goals": ["Goal 1", "Goal 2", "Goal 3"]
    },
    {
      "name": "Second persona name",
      "role": "Their job title or role",
      "painPoints": ["Pain point 1", "Pain point 2", "Pain point 3"],
      "goals": ["Goal 1", "Goal 2", "Goal 3"]
    }
  ],
  "userStories": [
    { "persona": "Persona name", "action": "what they want to do", "benefit": "why they want it" },
    { "persona": "Persona name", "action": "what they want to do", "benefit": "why they want it" },
    { "persona": "Persona name", "action": "what they want to do", "benefit": "why they want it" },
    { "persona": "Persona name", "action": "what they want to do", "benefit": "why they want it" },
    { "persona": "Persona name", "action": "what they want to do", "benefit": "why they want it" }
  ],
  "functionalRequirements": [
    "Requirement 1 — specific feature or capability",
    "Requirement 2",
    "Requirement 3",
    "Requirement 4",
    "Requirement 5",
    "Requirement 6",
    "Requirement 7"
  ],
  "nonFunctionalRequirements": [
    "Performance: specific target",
    "Security: specific requirement",
    "Scalability: specific target",
    "Reliability: specific target",
    "Usability: specific requirement"
  ],
  "mvpScope": {
    "included": ["Feature 1", "Feature 2", "Feature 3", "Feature 4", "Feature 5"],
    "excluded": ["Feature A (post-MVP)", "Feature B (post-MVP)", "Feature C (post-MVP)"]
  },
  "successMetrics": [
    "Metric 1 — specific and measurable with target",
    "Metric 2 — specific and measurable with target",
    "Metric 3 — specific and measurable with target",
    "Metric 4 — specific and measurable with target"
  ],
  "futureRoadmap": [
    { "phase": "Phase 2 — name", "features": ["Feature 1", "Feature 2", "Feature 3"] },
    { "phase": "Phase 3 — name", "features": ["Feature 1", "Feature 2", "Feature 3"] }
  ]
}`;

  let content: PrdContent;
  try {
    const raw = await generateText(prompt);
    content = JSON.parse(raw) as PrdContent;
  } catch (err) {
    const msg = err instanceof Error ? err.message : null;
    return { error: msg ?? "Failed to generate PRD. Please try again." };
  }

  await prisma.artifact.create({
    data: {
      projectId,
      agent: "PM",
      title: "Product Requirements Document",
      content: JSON.stringify(content),
    },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
  return {};
}

export async function generateArchitecture(projectId: string): Promise<{ error?: string }> {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project || project.userId !== userId) return { error: "Project not found." };

  const existingArch = await prisma.artifact.findFirst({
    where: { projectId, agent: "CTO" },
  });
  if (existingArch) return { error: "Architecture already generated." };

  const visionArtifact = await prisma.artifact.findFirst({
    where: { projectId, agent: "CEO" },
  });
  if (!visionArtifact) return { error: "Generate the Vision first." };

  const prdArtifact = await prisma.artifact.findFirst({
    where: { projectId, agent: "PM" },
  });
  if (!prdArtifact) return { error: "Generate the PRD first." };

  let visionContent: VisionContent;
  let prdContent: PrdContent;
  try {
    visionContent = JSON.parse(visionArtifact.content) as VisionContent;
    prdContent = JSON.parse(prdArtifact.content) as PrdContent;
  } catch {
    return { error: "Artifact data is malformed." };
  }

  const prompt = `You are the CTO of a software company. The CEO has defined the vision and the PM has written the PRD. Now you must define the complete technical architecture.

Project: ${project.title}
Description: ${project.description}

Vision: ${visionContent.vision}
Mission: ${visionContent.mission}

Problem Statement: ${prdContent.problemStatement}

Functional Requirements:
${prdContent.functionalRequirements.map((r, i) => `${i + 1}. ${r}`).join("\n")}

MVP Scope (Included):
${prdContent.mvpScope.included.map((f) => `- ${f}`).join("\n")}

Respond with ONLY a valid JSON object — no markdown, no explanation, no code fences — in this exact shape:
{
  "type": "ARCHITECTURE",
  "techStack": {
    "frontend": ["Technology 1", "Technology 2"],
    "backend": ["Technology 1", "Technology 2"],
    "database": ["Technology 1"],
    "infrastructure": ["Technology 1", "Technology 2"],
    "thirdParty": ["Service 1", "Service 2"]
  },
  "systemOverview": "3-4 sentences describing the overall system architecture, how components interact, and the key architectural decisions made.",
  "databaseSchema": [
    {
      "entity": "EntityName",
      "fields": ["id: string (PK)", "fieldName: type — description"],
      "relationships": ["belongs to EntityName", "has many EntityName"]
    }
  ],
  "apiDesign": [
    { "method": "GET", "endpoint": "/api/resource", "description": "What this endpoint does", "auth": true },
    { "method": "POST", "endpoint": "/api/resource", "description": "What this endpoint does", "auth": true },
    { "method": "PUT", "endpoint": "/api/resource/:id", "description": "What this endpoint does", "auth": true },
    { "method": "DELETE", "endpoint": "/api/resource/:id", "description": "What this endpoint does", "auth": true }
  ],
  "frontendArchitecture": {
    "structure": "Description of folder structure and component organization.",
    "stateManagement": "Description of how state is managed across the application.",
    "keyPages": ["Page 1 — description", "Page 2 — description", "Page 3 — description"]
  },
  "authStrategy": "2-3 sentences describing the authentication and authorization approach, token strategy, and session management.",
  "deploymentStrategy": {
    "hosting": "Where and how the app is hosted.",
    "ciCd": "CI/CD pipeline description.",
    "environments": ["development", "staging", "production"]
  },
  "scalabilityConsiderations": [
    "Consideration 1 — specific and actionable",
    "Consideration 2 — specific and actionable",
    "Consideration 3 — specific and actionable",
    "Consideration 4 — specific and actionable"
  ],
  "risksAndTradeoffs": [
    { "risk": "Risk description", "impact": "High", "mitigation": "How to mitigate this risk" },
    { "risk": "Risk description", "impact": "Medium", "mitigation": "How to mitigate this risk" },
    { "risk": "Risk description", "impact": "Low", "mitigation": "How to mitigate this risk" }
  ]
}`;

  let content: ArchitectureContent;
  try {
    const raw = await generateText(prompt);
    content = JSON.parse(raw) as ArchitectureContent;
  } catch (err) {
    const msg = err instanceof Error ? err.message : null;
    return { error: msg ?? "Failed to generate architecture. Please try again." };
  }

  await prisma.artifact.create({
    data: {
      projectId,
      agent: "CTO",
      title: "Technical Architecture",
      content: JSON.stringify(content),
    },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
  return {};
}

export async function generateTasks(projectId: string): Promise<{ error?: string }> {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project || project.userId !== userId) return { error: "Project not found." };

  const existingTasks = await prisma.artifact.findFirst({
    where: { projectId, agent: "EM" },
  });
  if (existingTasks) return { error: "Engineering plan already generated." };

  const [visionArtifact, prdArtifact, archArtifact] = await Promise.all([
    prisma.artifact.findFirst({ where: { projectId, agent: "CEO" } }),
    prisma.artifact.findFirst({ where: { projectId, agent: "PM" } }),
    prisma.artifact.findFirst({ where: { projectId, agent: "CTO" } }),
  ]);

  if (!visionArtifact) return { error: "Generate the Vision first." };
  if (!prdArtifact) return { error: "Generate the PRD first." };
  if (!archArtifact) return { error: "Generate the Architecture first." };

  let visionContent: VisionContent;
  let prdContent: PrdContent;
  let archContent: ArchitectureContent;
  try {
    visionContent = JSON.parse(visionArtifact.content) as VisionContent;
    prdContent = JSON.parse(prdArtifact.content) as PrdContent;
    archContent = JSON.parse(archArtifact.content) as ArchitectureContent;
  } catch {
    return { error: "Artifact data is malformed." };
  }

  const prompt = `You are the Engineering Manager of a software company. The CEO, PM, and CTO have done their work. Now you must create a complete, executable engineering plan broken into epics, features, and tasks.

Project: ${project.title}
Vision: ${visionContent.vision}

MVP Features to build:
${prdContent.mvpScope.included.map((f) => `- ${f}`).join("\n")}

Functional Requirements:
${prdContent.functionalRequirements.map((r, i) => `${i + 1}. ${r}`).join("\n")}

Tech Stack:
- Frontend: ${archContent.techStack.frontend.join(", ")}
- Backend: ${archContent.techStack.backend.join(", ")}
- Database: ${archContent.techStack.database.join(", ")}
- Infrastructure: ${archContent.techStack.infrastructure.join(", ")}

Database Entities: ${archContent.databaseSchema.map((e) => e.entity).join(", ")}

API Endpoints: ${archContent.apiDesign.length} endpoints covering ${[...new Set(archContent.apiDesign.map((e) => e.endpoint.split("/")[2]))].join(", ")}

Respond with ONLY a valid JSON object — no markdown, no explanation, no code fences — in this exact shape:
{
  "type": "TASKS",
  "epics": [
    {
      "id": "E1",
      "title": "Epic title",
      "description": "What this epic covers and why it matters.",
      "priority": "P0",
      "features": [
        {
          "id": "E1-F1",
          "title": "Feature title",
          "description": "What this feature does.",
          "priority": "P0",
          "estimatedEffort": "2 days",
          "tasks": [
            {
              "id": "E1-F1-T1",
              "title": "Task title",
              "description": "Specific technical work to be done.",
              "type": "backend",
              "priority": "P0",
              "estimatedEffort": "4 hours",
              "dependencies": [],
              "subtasks": [
                "Subtask description 1",
                "Subtask description 2"
              ]
            }
          ]
        }
      ]
    }
  ],
  "sprintPlan": [
    {
      "sprint": 1,
      "goal": "What will be achieved by the end of this sprint.",
      "taskIds": ["E1-F1-T1", "E1-F1-T2"]
    }
  ],
  "implementationOrder": ["E1 — reason", "E2 — reason", "E3 — reason"],
  "totalEstimate": "X weeks"
}

Rules:
- Create 3-5 epics covering the full MVP scope
- Each epic should have 2-4 features
- Each feature should have 2-5 tasks
- Each task must have a unique id following the pattern E[n]-F[n]-T[n]
- task type must be one of: frontend, backend, database, devops, design
- priority must be one of: P0, P1, P2 (P0 = must have, P1 = should have, P2 = nice to have)
- dependencies array contains task ids that must be completed first
- estimatedEffort uses hours (e.g. "4 hours") or days (e.g. "2 days")
- sprintPlan should cover 2-4 sprints of 1 week each
- implementationOrder lists epic ids with a brief reason why that order makes sense`;

  let content: TasksContent;
  try {
    const raw = await generateText(prompt);
    content = JSON.parse(raw) as TasksContent;
  } catch (err) {
    const msg = err instanceof Error ? err.message : null;
    return { error: msg ?? "Failed to generate engineering plan. Please try again." };
  }

  await prisma.artifact.create({
    data: {
      projectId,
      agent: "EM",
      title: "Engineering Plan",
      content: JSON.stringify(content),
    },
  });

  revalidatePath(`/dashboard/projects/${projectId}`);
  return {};
}
