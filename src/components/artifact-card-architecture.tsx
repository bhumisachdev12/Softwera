import type { ArchitectureContent } from "@/types/artifacts";

type Props = {
  content: ArchitectureContent;
};

const METHOD_COLORS: Record<string, string> = {
  GET: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  POST: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  PUT: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  PATCH: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  DELETE: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const IMPACT_COLORS: Record<string, string> = {
  High: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  Low: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
};

export function ArtifactCardArchitecture({ content }: Props) {
  return (
    <div className="space-y-6">
      <Section label="Tech Stack">
        <div className="space-y-2">
          {(
            [
              ["Frontend", content.techStack.frontend],
              ["Backend", content.techStack.backend],
              ["Database", content.techStack.database],
              ["Infrastructure", content.techStack.infrastructure],
              ["Third Party", content.techStack.thirdParty],
            ] as [string, string[]][]
          ).map(([category, items]) =>
            items.length > 0 ? (
              <div key={category} className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground w-24 shrink-0">{category}</span>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : null
          )}
        </div>
      </Section>

      <Section label="System Overview">
        <p className="text-sm leading-relaxed">{content.systemOverview}</p>
      </Section>

      <Section label="Database Schema">
        <div className="space-y-3">
          {content.databaseSchema.map((entity, i) => (
            <div key={i} className="rounded-lg border bg-muted/40 p-3">
              <p className="text-sm font-semibold mb-2">{entity.entity}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                    Fields
                  </p>
                  <ul className="space-y-0.5">
                    {entity.fields.map((f, j) => (
                      <li key={j} className="text-xs font-mono text-muted-foreground">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                {entity.relationships.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                      Relationships
                    </p>
                    <ul className="space-y-0.5">
                      {entity.relationships.map((r, j) => (
                        <li key={j} className="text-xs text-muted-foreground flex gap-1.5">
                          <span className="select-none">→</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section label="API Design">
        <div className="space-y-2">
          {content.apiDesign.map((ep, i) => (
            <div key={i} className="flex items-start gap-3">
              <span
                className={`inline-flex items-center rounded px-1.5 py-0.5 text-xs font-bold font-mono shrink-0 ${METHOD_COLORS[ep.method] ?? ""}`}
              >
                {ep.method}
              </span>
              <div className="min-w-0">
                <span className="text-xs font-mono text-muted-foreground">{ep.endpoint}</span>
                <p className="text-sm mt-0.5">{ep.description}</p>
              </div>
              {ep.auth && (
                <span className="text-xs text-muted-foreground shrink-0 mt-0.5">🔒</span>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section label="Frontend Architecture">
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
              Structure
            </p>
            <p className="text-sm leading-relaxed">{content.frontendArchitecture.structure}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
              State Management
            </p>
            <p className="text-sm leading-relaxed">{content.frontendArchitecture.stateManagement}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
              Key Pages
            </p>
            <BulletList items={content.frontendArchitecture.keyPages} />
          </div>
        </div>
      </Section>

      <Section label="Authentication Strategy">
        <p className="text-sm leading-relaxed">{content.authStrategy}</p>
      </Section>

      <Section label="Deployment Strategy">
        <div className="space-y-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
              Hosting
            </p>
            <p className="text-sm">{content.deploymentStrategy.hosting}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
              CI/CD
            </p>
            <p className="text-sm">{content.deploymentStrategy.ciCd}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {content.deploymentStrategy.environments.map((env, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium"
              >
                {env}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section label="Scalability Considerations">
        <BulletList items={content.scalabilityConsiderations} />
      </Section>

      <Section label="Risks & Trade-offs">
        <div className="space-y-2">
          {content.risksAndTradeoffs.map((item, i) => (
            <div key={i} className="rounded-lg border bg-muted/40 p-3">
              <div className="flex items-start justify-between gap-3 mb-1">
                <p className="text-sm font-medium">{item.risk}</p>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold shrink-0 ${IMPACT_COLORS[item.impact] ?? ""}`}
                >
                  {item.impact}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="font-medium">Mitigation:</span> {item.mitigation}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
        {label}
      </p>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item, i) => (
        <li key={i} className="text-sm flex gap-2">
          <span className="text-muted-foreground select-none shrink-0">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
