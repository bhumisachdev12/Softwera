"use client";

import { useActionState } from "react";
import { createProject } from "@/actions/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type State = { error?: string } | null;

async function createProjectAction(_prev: State, formData: FormData): Promise<State> {
  try {
    await createProject(formData);
    return null;
  } catch (err) {
    if (err instanceof Error && !err.message.includes("NEXT_REDIRECT")) {
      return { error: err.message };
    }
    throw err;
  }
}

export function NewProjectForm() {
  const [state, formAction, pending] = useActionState(createProjectAction, null);

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Project Name</Label>
        <Input
          id="title"
          name="title"
          placeholder="My awesome project"
          required
          maxLength={100}
          disabled={pending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Idea Description</Label>
        <Textarea
          id="description"
          name="description"
          placeholder="Describe your idea in detail..."
          required
          rows={6}
          maxLength={2000}
          disabled={pending}
        />
      </div>

      {state?.error && (
        <p className="text-sm text-destructive">{state.error}</p>
      )}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Creating..." : "Create Project"}
      </Button>
    </form>
  );
}
