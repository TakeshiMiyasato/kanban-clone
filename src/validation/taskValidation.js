import { z } from "zod";
import { PRIORITIES } from "../types/task.js";

export const taskSchema = z.object({
    title: z
        .string()
        .min(1, "Title is required")
        .max(100, "Title must be at most 100 characters"),
    description: z
        .string()
        .max(500, "Description must be at most 500 characters")
        .optional()
        .or(z.literal("")),
    assignee: z
        .string()
        .max(50, "Assignee must be at most 50 characters")
        .optional()
        .or(z.literal("")),
    priority: z.enum(PRIORITIES, {
        errorMap: () => ({ message: "Invalid priority" }),
    }),
});

export const defaultTaskValues = {
    title: "",
    description: "",
    assignee: "",
    priority: "medium",
};
