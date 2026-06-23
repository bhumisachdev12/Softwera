"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, ArrowRight, ArrowLeft } from "lucide-react";
import type { Epic, EngineeringTask, Sprint } from "@/types/artifacts";

type Column = "Backlog" | "Todo" | "In Progress" | "Done";
const COLUMNS: Column[] = ["Backlog", "Todo", "In Progress", "Done"];

const PRIORITY_STYLES: Record<string, string> = {
  P0: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  P1: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  P2: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
};

const TYPE_STYLES: Record<string, string> = {
  frontend: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  backend: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  database: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  devops: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  design: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
};

type TaskWithContext = EngineeringTask & { featureTitle: string; epicTitle: string };

type Props = {
  epics: Epic[];
  sprintPlan: Sprint[];
};

export function TaskBoard({ epics, sprintPlan }: Props) {
  const allTasks: TaskWithContext[] = epics.flatMap((epic) =>
    epic.features.flatMap((feature) =>
      feature.tasks.map((task) => ({
        ...task,
        featureTitle: feature.title,
        epicTitle: epic.title,
      }))
    )
  );

  const [columns, setColumns] = useState<Record<string, Column>>(() =>
    Object.fromEntries(allTasks.map((t) => [t.id, "Backlog" as Column]))
  );
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [sprintOpen, setSprintOpen] = useState(false);

  function advance(taskId: string) {
    setColumns((prev) => {
      const cur = prev[taskId];
      const idx = COLUMNS.indexOf(cur);
      if (idx === COLUMNS.length - 1) return prev;
      return { ...prev, [taskId]: COLUMNS[idx + 1] };
    });
  }

  function retreat(taskId: string) {
    setColumns((prev) => {
      const cur = prev[taskId];
      const idx = COLUMNS.indexOf(cur);
      if (idx === 0) return prev;
      return { ...prev, [taskId]: COLUMNS[idx - 1] };
    });
  }

  function toggleExpand(taskId: string) {
    setExpanded((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  }

  const tasksByColumn = (col: Column) => allTasks.filter((t) => columns[t.id] === col);

  return (
    <div className="space-y-4">
      {/* Board */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {COLUMNS.map((col) => {
          const tasks = tasksByColumn(col);
          return (
            <div key={col} className="flex flex-col min-h-40">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {col}
                </span>
                <span className="text-xs text-muted-foreground bg-muted rounded-full px-1.5 py-0.5">
                  {tasks.length}
                </span>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    column={col}
                    isExpanded={!!expanded[task.id]}
                    onToggle={() => toggleExpand(task.id)}
                    onAdvance={() => advance(task.id)}
                    onRetreat={() => retreat(task.id)}
                  />
                ))}
                {tasks.length === 0 && (
                  <div className="flex-1 rounded-lg border border-dashed flex items-center justify-center py-6">
                    <span className="text-xs text-muted-foreground/50">Empty</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sprint Plan */}
      <div className="border rounded-xl overflow-hidden">
        <button
          onClick={() => setSprintOpen((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-muted/50 transition-colors"
        >
          <span>Sprint Plan ({sprintPlan.length} sprints)</span>
          {sprintOpen ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {sprintOpen && (
          <div className="border-t divide-y">
            {sprintPlan.map((sprint) => (
              <div key={sprint.sprint} className="px-4 py-3">
                <p className="text-sm font-medium mb-1">Sprint {sprint.sprint}</p>
                <p className="text-xs text-muted-foreground mb-2">{sprint.goal}</p>
                <div className="flex flex-wrap gap-1">
                  {sprint.taskIds.map((id) => (
                    <span
                      key={id}
                      className="inline-flex items-center rounded border px-1.5 py-0.5 text-xs font-mono text-muted-foreground"
                    >
                      {id}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

type TaskCardProps = {
  task: TaskWithContext;
  column: Column;
  isExpanded: boolean;
  onToggle: () => void;
  onAdvance: () => void;
  onRetreat: () => void;
};

function TaskCard({ task, column, isExpanded, onToggle, onAdvance, onRetreat }: TaskCardProps) {
  const colIdx = COLUMNS.indexOf(column);
  return (
    <div className="rounded-lg border bg-card text-sm shadow-sm">
      <div className="p-3">
        <div className="flex items-start gap-2 mb-2">
          <span className="font-mono text-xs text-muted-foreground shrink-0 mt-0.5">{task.id}</span>
          <button onClick={onToggle} className="text-left flex-1 font-medium leading-snug hover:text-primary transition-colors">
            {task.title}
          </button>
        </div>
        <div className="flex flex-wrap gap-1 mb-2">
          <Badge label={task.priority} className={PRIORITY_STYLES[task.priority]} />
          <Badge label={task.type} className={TYPE_STYLES[task.type] ?? ""} />
          <Badge label={task.estimatedEffort} className="bg-muted text-muted-foreground" />
        </div>
        <div className="flex items-center justify-between">
          <button
            onClick={onToggle}
            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-0.5 transition-colors"
          >
            {isExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
            {task.subtasks.length} subtasks
          </button>
          <div className="flex items-center gap-1">
            {colIdx > 0 && (
              <button
                onClick={onRetreat}
                className="p-1 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                title="Move back"
              >
                <ArrowLeft className="h-3 w-3" />
              </button>
            )}
            {colIdx < COLUMNS.length - 1 && (
              <button
                onClick={onAdvance}
                className="p-1 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                title="Move forward"
              >
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t px-3 py-3 space-y-3 bg-muted/30">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
              Context
            </p>
            <p className="text-xs text-muted-foreground">
              {task.epicTitle} → {task.featureTitle}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
              Description
            </p>
            <p className="text-xs leading-relaxed">{task.description}</p>
          </div>
          {task.subtasks.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                Subtasks
              </p>
              <ul className="space-y-1">
                {task.subtasks.map((st, i) => (
                  <li key={i} className="text-xs flex gap-1.5">
                    <span className="text-muted-foreground select-none mt-px">☐</span>
                    {st}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {task.dependencies.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                Dependencies
              </p>
              <div className="flex flex-wrap gap-1">
                {task.dependencies.map((dep) => (
                  <span
                    key={dep}
                    className="inline-flex items-center rounded border px-1.5 py-0.5 text-xs font-mono text-muted-foreground"
                  >
                    {dep}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Badge({ label, className }: { label: string; className: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${className}`}>
      {label}
    </span>
  );
}
