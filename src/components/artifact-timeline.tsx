import { ArtifactCard } from "@/components/artifact-card";
import type { Artifact } from "@/types";

type Props = {
  artifacts: Artifact[];
};

export function ArtifactTimeline({ artifacts }: Props) {
  if (artifacts.length === 0) return null;

  return (
    <div className="space-y-4">
      {artifacts.map((artifact) => (
        <ArtifactCard key={artifact.id} artifact={artifact} />
      ))}
    </div>
  );
}
