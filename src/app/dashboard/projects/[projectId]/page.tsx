import Link from "next/link";
import { getProject } from "@/actions/projects";
import { ArtifactSection } from "@/components/artifact-section";
import { GenerateVisionButton } from "@/components/generate-vision-button";
import { GeneratePrdButton } from "@/components/generate-prd-button";
import { GenerateArchitectureButton } from "@/components/generate-architecture-button";
import { GenerateTasksButton } from "@/components/generate-tasks-button";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

type Props = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  const hasVision = project.artifacts.some((a) => a.agent === "CEO");
  const hasPrd = project.artifacts.some((a) => a.agent === "PM");
  const hasArchitecture = project.artifacts.some((a) => a.agent === "CTO");
  const hasTasks = project.artifacts.some((a) => a.agent === "EM");

  const date = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(project.createdAt));

  return (
    <div className="max-w-4xl mx-auto">
      <Button asChild variant="ghost" size="sm" className="-ml-2 mb-6">
        <Link href="/dashboard">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>

      <div className="border rounded-xl bg-card p-6 mb-8">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold">{project.title}</h1>
            <p className="text-xs text-muted-foreground mt-1">Created {date}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {!hasVision && <GenerateVisionButton projectId={project.id} />}
            {hasVision && !hasPrd && <GeneratePrdButton projectId={project.id} />}
            {hasPrd && !hasArchitecture && <GenerateArchitectureButton projectId={project.id} />}
            {hasArchitecture && !hasTasks && <GenerateTasksButton projectId={project.id} />}
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
          {project.description}
        </p>
      </div>

      <ArtifactSection artifacts={project.artifacts} />
    </div>
  );
}
