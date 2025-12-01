import { STATUSES } from "../types/task.js";

function generateTaskId() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
}

export function buildNewTask({
    title,
    description = "",
    assignee = "",
    priority = "medium",
}) {
    const now = new Date().toISOString();

    return {
        id: generateTaskId(),
        title: (title || "").trim(),
        description: (description || "").trim(),
        assignee: (assignee || "").trim(),
        status: STATUSES[0],
        priority: priority || "medium",
        createdAt: now,
    };
}

export function addTask(tasks, taskData) {
    const newTask = buildNewTask(taskData);
    return [...tasks, newTask];
}

export function updateTaskStatus(tasks, taskId, newStatus) {
    return tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
    );
}
