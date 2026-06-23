import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(project.createdAt));

  return (
    <Card className="flex flex-col hover:shadow-md transition-shadow">
      <CardHeader className="flex-1">
        <CardTitle className="text-lg">{project.title}</CardTitle>
        <CardDescription className="line-clamp-3 mt-1">{project.description}</CardDescription>
      </CardHeader>
      <CardFooter className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{date}</span>
        <Button asChild size="sm" variant="outline">
          <Link href={`/dashboard/projects/${project.id}`}>View</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
