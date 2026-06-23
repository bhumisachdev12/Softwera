import { TaskBoard } from "@/components/task-board";
import type { TasksContent } from "@/types/artifacts";

type Props = {
  content: TasksContent;
};

export function ArtifactCardTasks({ content }: Props) {
  const totalFeatures = content.epics.reduce((sum, e) => sum + e.features.length, 0);
  const totalTasks = content.epics.reduce(
    (sum, e) => sum + e.features.reduce((s, f) => s + f.tasks.length, 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Epics" value={content.epics.length} />
        <StatCard label="Features" value={totalFeatures} />
        <StatCard label="Tasks" value={totalTasks} />
        <StatCard label="Estimate" value={content.totalEstimate} />
      </div>

      {/* Implementation Order */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Implementation Order
        </p>
        <ol className="space-y-1">
          {content.implementationOrder.map((item, i) => (
            <li key={i} className="text-sm flex gap-3">
              <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Kanban Board */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Task Board
        </p>
        <TaskBoard epics={content.epics} sprintPlan={content.sprintPlan} />
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border bg-muted/40 p-3 text-center">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}
