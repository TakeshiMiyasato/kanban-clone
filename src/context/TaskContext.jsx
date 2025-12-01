import { createContext, useContext, useEffect, useState } from "react";
import {
    getStoredTasks,
    persistTasks,
} from "../services/taskStorageService.js";
import {
    addTask as addTaskToList,
    updateTaskStatus,
} from "../services/taskService.js";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => getStoredTasks());

    useEffect(() => {
        persistTasks(tasks);
    }, [tasks]);

    const addTask = (taskData) => {
        setTasks((prev) => addTaskToList(prev, taskData));
    };

    const moveTask = (taskId, newStatus) => {
        setTasks((prev) => updateTaskStatus(prev, taskId, newStatus));
    };

    const updateTask = (taskId, updates) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === taskId ? { ...t, ...updates } : t))
        );
    };

    const removeTask = (taskId) => {
        setTasks((prev) => prev.filter((t) => t.id !== taskId));
    };

    const value = {
        tasks,
        addTask,
        moveTask,
        updateTask,
        removeTask,
    };

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
    const ctx = useContext(TaskContext);
    if (!ctx) {
        throw new Error("useTasks must be used within a TaskProvider");
    }
    return ctx;
}
