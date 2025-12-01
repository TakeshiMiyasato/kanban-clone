import { useState } from "react";

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";

import { TaskForm } from "../forms/TaskForm.jsx";
import { useTasks } from "../../context/TaskContext.jsx";
import { useNotification } from "../../context/NotificationContext.jsx";

export function TaskDialog() {
    const [open, setOpen] = useState(false);
    const { addTask } = useTasks();
    const { showNotification } = useNotification();

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleCreateTask = (data) => {
        addTask({
            title: data.title,
            description: data.description,
            assignee: data.assignee,
            priority: data.priority,
        });
        showNotification("Task created successfully!", "success");
    };

    return (
        <>
            <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={handleOpen}
            >
                New Task
            </Button>

            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>Create New Task</DialogTitle>

                <DialogContent dividers>
                    <TaskForm
                        onSubmit={handleCreateTask}
                        onSuccess={handleClose}
                        submitLabel="Create Task"
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
