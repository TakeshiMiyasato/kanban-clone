import { useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { DndContext, DragOverlay } from "@dnd-kit/core";

import { BOARD_COLUMNS } from "../../config/board.js";
import { Column } from "../columns/Column.jsx";
import { useTasks } from "../../context/TaskContext.jsx";
import { useRole } from "../../context/RoleContext.jsx";
import { useNotification } from "../../context/NotificationContext.jsx";
import { validateTaskMove } from "../../services/taskRulesService.js";
import { TaskCard } from "../tasks/TaskCard.jsx";
import { TaskDetailsDialog } from "../dialogs/TaskDetailsDialog.jsx";
import { EditTaskDialog } from "../dialogs/EditTaskDialog.jsx";
import { ConfirmDeleteDialog } from "../dialogs/ConfirmDeleteDialog.jsx";

export function Board({ filters }) {
    const { tasks, moveTask, updateTask, removeTask } = useTasks();
    const { currentRole } = useRole();
    const { showNotification } = useNotification();

    const [activeId, setActiveId] = useState(null);
    const [selectedTaskId, setSelectedTaskId] = useState(null);
    const [editTaskData, setEditTaskData] = useState(null);
    const [taskToDelete, setTaskToDelete] = useState(null);

    const activeTask = activeId
        ? tasks.find((t) => t.id === activeId) || null
        : null;

    const selectedTask = selectedTaskId
        ? tasks.find((t) => t.id === selectedTaskId) || null
        : null;

    const searchText = filters?.search?.trim().toLowerCase() || "";
    const assigneeFilter = filters?.assignee || "all";

    const filteredTasks = tasks.filter((task) => {
        if (assigneeFilter !== "all") {
            if (!task.assignee || task.assignee !== assigneeFilter) {
                return false;
            }
        }

        if (searchText) {
            const haystack = `${task.title} ${task.description || ""}`.toLowerCase();
            if (!haystack.includes(searchText)) {
                return false;
            }
        }

        return true;
    });

    const handleDragStart = (event) => {
        setActiveId(event.active.id);
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        const taskId = active.id;
        const toStatus = over.id;

        const task = tasks.find((t) => t.id === taskId);
        if (!task) return;

        const fromStatus = task.status;

        if (fromStatus === toStatus) {
            setSelectedTaskId(taskId);
            return;
        }

        const { allowed, reason } = validateTaskMove({
            role: currentRole,
            fromStatus,
            toStatus,
        });

        if (!allowed) {
            showNotification(
                "You cannot move this task to that column with your current role.",
                "error"
            );
            console.warn("Move not allowed:", reason);
            return;
        }

        moveTask(taskId, toStatus);
    };

    const handleDragCancel = () => {
        setActiveId(null);
    };

    const handleCloseDetails = () => {
        setSelectedTaskId(null);
    };

    const handleEditFromDetails = (task) => {
        setEditTaskData(task);
        setSelectedTaskId(null);
    };

    const handleDeleteFromDetails = (task) => {
        setTaskToDelete(task);
        setSelectedTaskId(null);
    };

    const handleSaveTask = (data) => {
        if (!editTaskData) return;

        updateTask(editTaskData.id, {
            title: data.title,
            description: data.description,
            assignee: data.assignee,
            priority: data.priority,
        });

        setEditTaskData(null);
        showNotification("Task updated successfully!", "success");
    };


    const handleConfirmDeleteTask = () => {
        if (!taskToDelete) return;

        removeTask(taskToDelete.id);

        if (selectedTaskId === taskToDelete.id) {
            setSelectedTaskId(null);
        }

        setTaskToDelete(null);
        showNotification("Task deleted.", "info");
    };

    return (
        <Box sx={{ mt: 2 }}>
            <DndContext
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragCancel={handleDragCancel}
            >
                <Grid container spacing={2}>
                    {BOARD_COLUMNS.map((column) => {
                        const columnTasks = filteredTasks.filter(
                            (task) => task.status === column.id
                        );

                        return (
                            <Grid
                                key={column.id}
                                item
                                xs={12}
                                sm={6}
                                md={3}
                            >
                                <Column
                                    id={column.id}
                                    title={column.label}
                                    tasks={columnTasks}
                                    activeId={activeId}
                                />
                            </Grid>
                        );
                    })}
                </Grid>

                <DragOverlay>
                    {activeTask ? <TaskCard task={activeTask} /> : null}
                </DragOverlay>
            </DndContext>

            <TaskDetailsDialog
                open={selectedTask !== null}
                task={selectedTask}
                onClose={handleCloseDetails}
                onEdit={handleEditFromDetails}
                onDelete={handleDeleteFromDetails}
            />

            <EditTaskDialog
                open={editTaskData !== null}
                task={editTaskData}
                onClose={() => setEditTaskData(null)}
                onSubmit={handleSaveTask}
            />

            <ConfirmDeleteDialog
                open={taskToDelete !== null}
                onClose={() => setTaskToDelete(null)}
                onConfirm={handleConfirmDeleteTask}
            />
        </Box>
    );
}
