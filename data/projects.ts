export type ProjectStatus = "completed" | "ongoing";

export type Project = {
  id: string;
  title: string;
  location: string;
  status: ProjectStatus;
  description: string;
  image?: string; // for example "/images/projects/estate-1.jpg"
};

export const statusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  ongoing: "Ongoing",
};

// TODO: replace these two samples with real projects from Malanga 1.
// To add a project, copy one block, change the values and give it a new id.
// Photos: save them in public/images/projects/ and uncomment the image line.
export const projects: Project[] = [
  {
    id: "sample-completed",
    title: "Sample project: completed house",
    location: "Tamale",
    status: "completed",
    description: "Add a short description of this project.",
    // image: "/images/projects/sample-completed.jpg",
  },
  {
    id: "sample-ongoing",
    title: "Sample project: ongoing development",
    location: "Tamale",
    status: "ongoing",
    description: "Add a short description of this project.",
    // image: "/images/projects/sample-ongoing.jpg",
  },
];