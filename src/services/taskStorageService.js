import { loadFromStorage, saveToStorage } from "../utils/storage.js";

const TASKS_STORAGE_KEY = "kanban_tasks";

export function getStoredTasks() {
    const tasks = loadFromStorage(TASKS_STORAGE_KEY, []);
    if (!Array.isArray(tasks)) return [];
    return tasks;
}

export function persistTasks(tasks) {
    saveToStorage(TASKS_STORAGE_KEY, tasks);
}
