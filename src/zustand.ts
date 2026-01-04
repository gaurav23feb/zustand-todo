import { create } from "zustand";
import type { Task } from "./types/task.types";
import { persist } from "zustand/middleware";

interface TaskStore {
  tasks: Task[];
  addTask: (title: string, description: string) => void;
  updateTask: (
    updateId: string,
    updates: Partial<Omit<Task, "id" | "createdAt">>
  ) => void;
  deleteTask: (id: string) => void;
  getTaskById: (id: string) => void;
  clearAllTasks: () => void;
  toggleTaskStatus: (id: string) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      addTask: (title: string, description: string) => {
        const newTask: Task = {
          id: Date.now().toString(),
          title,
          description,
          tStatus: "pending",
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
      },
      updateTask: (
        id: string,
        updates: Partial<Omit<Task, "id" | "createdAt">>
      ) => {
        set((state) => ({
          tasks: state.tasks.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        }));
      },
      deleteTask: (id: string) => {
        set((state) => ({
          tasks: state.tasks.filter((item) => item.id !== id),
        }));
      },
      getTaskById: (id: string) => {
        return get().tasks.find((item) => item.id === id);
      },
      toggleTaskStatus: (id: string) => {
        set((state) => ({
          tasks: state.tasks.map((item) =>
            item.id === id
              ? {
                  ...item,
                  tStatus: item.tStatus === "pending" ? "completed" : "pending",
                }
              : item
          ),
        }));
      },
      clearAllTasks: () => {
        if (window.confirm("Are you sure? You want to delete all tasks...?")) {
          set({ tasks: [] });
        }
      },
    }),
    { name: "taskStorage" }
  )
);
