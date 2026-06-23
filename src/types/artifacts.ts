export type ArtifactType = "VISION" | "PRD" | "ARCHITECTURE" | "TASKS";

export type VisionContent = {
  type: "VISION";
  vision: string;
  mission: string;
  targetAudience: string;
  valueProposition: string;
  successMetrics: string[];
};

export type UserPersona = {
  name: string;
  role: string;
  painPoints: string[];
  goals: string[];
};

export type UserStory = {
  persona: string;
  action: string;
  benefit: string;
};

export type RoadmapPhase = {
  phase: string;
  features: string[];
};

export type MvpScope = {
  included: string[];
  excluded: string[];
};

export type PrdContent = {
  type: "PRD";
  problemStatement: string;
  userPersonas: UserPersona[];
  userStories: UserStory[];
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  mvpScope: MvpScope;
  successMetrics: string[];
  futureRoadmap: RoadmapPhase[];
};

export type TechStack = {
  frontend: string[];
  backend: string[];
  database: string[];
  infrastructure: string[];
  thirdParty: string[];
};

export type DbEntity = {
  entity: string;
  fields: string[];
  relationships: string[];
};

export type ApiEndpoint = {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  endpoint: string;
  description: string;
  auth: boolean;
};

export type FrontendArchitecture = {
  structure: string;
  stateManagement: string;
  keyPages: string[];
};

export type DeploymentStrategy = {
  hosting: string;
  ciCd: string;
  environments: string[];
};

export type RiskItem = {
  risk: string;
  impact: "High" | "Medium" | "Low";
  mitigation: string;
};

export type ArchitectureContent = {
  type: "ARCHITECTURE";
  techStack: TechStack;
  systemOverview: string;
  databaseSchema: DbEntity[];
  apiDesign: ApiEndpoint[];
  frontendArchitecture: FrontendArchitecture;
  authStrategy: string;
  deploymentStrategy: DeploymentStrategy;
  scalabilityConsiderations: string[];
  risksAndTradeoffs: RiskItem[];
};

export type Priority = "P0" | "P1" | "P2";

export type TaskType = "frontend" | "backend" | "database" | "devops" | "design";

export type EngineeringTask = {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  priority: Priority;
  estimatedEffort: string;
  dependencies: string[];
  subtasks: string[];
};

export type Feature = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  estimatedEffort: string;
  tasks: EngineeringTask[];
};

export type Epic = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  features: Feature[];
};

export type Sprint = {
  sprint: number;
  goal: string;
  taskIds: string[];
};

export type TasksContent = {
  type: "TASKS";
  epics: Epic[];
  sprintPlan: Sprint[];
  implementationOrder: string[];
  totalEstimate: string;
};

export type ArtifactContent = VisionContent | PrdContent | ArchitectureContent | TasksContent;

export function parseArtifactContent(raw: string): ArtifactContent | null {
  try {
    return JSON.parse(raw) as ArtifactContent;
  } catch {
    return null;
  }
}
