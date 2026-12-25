export const projects = [
  {
    id: "taskflow",
    name: "TaskFlow",
    description:
      "I built TaskFlow so teams can assign work, discuss tasks and track progress across projects. Each person gets a single view of their assignments in My Tasks.",
    features: [
      "Drag tasks through four stages on a Kanban board.",
      "Set owner, manager and member permissions per project.",
      "Keep priorities, due dates and comments with each task.",
    ],
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://taskflow-ecru-nine.vercel.app",
    githubUrl: "https://github.com/luckydamami/Task-Management-System",
    workflow: {
      project: "Storefront launch",
      task: "Test mobile checkout",
      stages: ["Todo", "In Progress", "In Review", "Completed"],
    },
  },
];
