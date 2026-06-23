import type { PrdContent } from "@/types/artifacts";

type Props = {
  content: PrdContent;
};

export function ArtifactCardPrd({ content }: Props) {
  return (
    <div className="space-y-6">
      <Section label="Problem Statement">
        <p className="text-sm leading-relaxed">{content.problemStatement}</p>
      </Section>

      <Section label="User Personas">
        <div className="grid gap-3 sm:grid-cols-2">
          {content.userPersonas.map((persona, i) => (
            <div key={i} className="rounded-lg border bg-muted/40 p-3">
              <p className="font-medium text-sm">{persona.name}</p>
              <p className="text-xs text-muted-foreground mb-2">{persona.role}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">Pain Points</p>
              <ul className="space-y-0.5 mb-2">
                {persona.painPoints.map((p, j) => (
                  <li key={j} className="text-xs flex gap-1.5">
                    <span className="text-muted-foreground">•</span>{p}
                  </li>
                ))}
              </ul>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">Goals</p>
              <ul className="space-y-0.5">
                {persona.goals.map((g, j) => (
                  <li key={j} className="text-xs flex gap-1.5">
                    <span className="text-muted-foreground">•</span>{g}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section label="User Stories">
        <div className="space-y-2">
          {content.userStories.map((story, i) => (
            <div key={i} className="text-sm">
              <span className="font-medium">As {story.persona}</span>
              {", "}I want to {story.action} so that {story.benefit}.
            </div>
          ))}
        </div>
      </Section>

      <Section label="Functional Requirements">
        <BulletList items={content.functionalRequirements} />
      </Section>

      <Section label="Non-Functional Requirements">
        <BulletList items={content.nonFunctionalRequirements} />
      </Section>

      <Section label="MVP Scope">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Included</p>
            <BulletList items={content.mvpScope.included} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Excluded (Post-MVP)</p>
            <BulletList items={content.mvpScope.excluded} className="text-muted-foreground" />
          </div>
        </div>
      </Section>

      <Section label="Success Metrics">
        <BulletList items={content.successMetrics} />
      </Section>

      <Section label="Future Roadmap">
        <div className="space-y-3">
          {content.futureRoadmap.map((phase, i) => (
            <div key={i}>
              <p className="text-sm font-medium mb-1">{phase.phase}</p>
              <BulletList items={phase.features} />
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

function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className="space-y-1">
      {items.map((item, i) => (
        <li key={i} className={`text-sm flex gap-2 ${className ?? ""}`}>
          <span className="text-muted-foreground select-none shrink-0">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
