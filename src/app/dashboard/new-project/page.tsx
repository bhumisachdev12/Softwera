import Link from "next/link";
import { NewProjectForm } from "@/components/new-project-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NewProjectPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Button asChild variant="ghost" size="sm" className="-ml-2 mb-4">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">New Project</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Describe your idea and we will save it as a project.
        </p>
      </div>

      <div className="border rounded-xl bg-card p-6">
        <NewProjectForm />
      </div>
    </div>
  );
}
