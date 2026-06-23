import { Card, CardContent } from "@/components/ui/card";
import { ArtifactTimeline } from "@/components/artifact-timeline";
import { FileText } from "lucide-react";
import type { Artifact } from "@/types";

type Props = {
  artifacts: Artifact[];
};

export function ArtifactSection({ artifacts }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Artifacts</h2>
      {artifacts.length > 0 ? (
        <ArtifactTimeline artifacts={artifacts} />
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <FileText className="h-12 w-12 text-muted-foreground/40 mb-4" />
            <p className="text-sm text-muted-foreground">No artifacts yet.</p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Use the CEO Agent to generate your company vision.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
