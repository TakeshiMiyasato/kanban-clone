import { useTasks } from "../../context/taskContext";

export function DebugTasks() {
    const { tasks } = useTasks();

    return <pre>{JSON.stringify(tasks, null, 2)}</pre>;
}