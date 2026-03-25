import { create } from "zustand";
import type { Task, Status, Priority } from "../types";
import { generateTasks} from "../utils/TaskGenerate"

type Filters = {
  status?: Status;
  priority?: Priority;
  assignee?: string;
  dueDate?: string;
};

type TaskStore = {
  tasks: Task[];
  filters: Filters;

  setFilters: (filters: Partial<Filters>) => void;
  clearFilters: () => void;

  updateTaskStatus: (id: string, status: Status) => void;
};

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: generateTasks(500),

  filters: {},

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  clearFilters: () => set({ filters: {} }),

  updateTaskStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      ),
    }))

}));