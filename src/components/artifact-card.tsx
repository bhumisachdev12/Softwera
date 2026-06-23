import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { parseArtifactContent } from "@/types/artifacts";
import { ArtifactCardPrd } from "@/components/artifact-card-prd";
import { ArtifactCardArchitecture } from "@/components/artifact-card-architecture";
import { ArtifactCardTasks } from "@/components/artifact-card-tasks";
import type { Artifact } from "@/types";

type Props = {
  artifact: Artifact;
};

export function ArtifactCard({ artifact }: Props) {
  const content = parseArtifactContent(artifact.content);
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(artifact.createdAt));

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
              {artifact.agent} Agent
            </p>
            <CardTitle className="text-base">{artifact.title}</CardTitle>
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap mt-1">{date}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {content?.type === "VISION" && (
          <>
            <Field label="Vision" value={content.vision} />
            <Field label="Mission" value={content.mission} />
            <Field label="Target Audience" value={content.targetAudience} />
            <Field label="Value Proposition" value={content.valueProposition} />
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Success Metrics
              </p>
              <ul className="space-y-1">
                {content.successMetrics.map((metric, i) => (
                  <li key={i} className="text-sm flex gap-2">
                    <span className="text-muted-foreground select-none">•</span>
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {content?.type === "PRD" && <ArtifactCardPrd content={content} />}

        {content?.type === "ARCHITECTURE" && <ArtifactCardArchitecture content={content} />}

        {content?.type === "TASKS" && <ArtifactCardTasks content={content} />}

        {!content && (
          <pre className="text-xs text-muted-foreground whitespace-pre-wrap break-words">
            {artifact.content}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
        {label}
      </p>
      <p className="text-sm leading-relaxed">{value}</p>
    </div>
  );
}
