"use client";

import { useState, useTransition } from "react";
import { generatePrd } from "@/actions/artifacts";
import { Button } from "@/components/ui/button";
import { FileText, Loader2 } from "lucide-react";

type Props = {
  projectId: string;
};

export function GeneratePrdButton({ projectId }: Props) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    setError(null);
    startTransition(async () => {
      const result = await generatePrd(projectId);
      if (result.error) setError(result.error);
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={handleClick} disabled={isPending} size="sm" variant="outline">
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating PRD...
          </>
        ) : (
          <>
            <FileText className="h-4 w-4" />
            Generate PRD
          </>
        )}
      </Button>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
