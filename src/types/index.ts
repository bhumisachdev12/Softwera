export type Project = {
  id: string;
  title: string;
  description: string;
  userId: string;
  createdAt: Date;
};

export type Artifact = {
  id: string;
  projectId: string;
  agent: string;
  title: string;
  content: string;
  createdAt: Date;
};

export type ProjectWithArtifacts = Project & {
  artifacts: Artifact[];
};
