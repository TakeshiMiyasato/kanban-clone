import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";

import { TaskForm } from "../forms/TaskForm.jsx";

export function EditTaskDialog({ open, task, onClose, onSubmit }) {
    if (!task) return null;

    const handleSubmit = (data) => {
        onSubmit(data);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Edit Task</DialogTitle>

            <DialogContent dividers>
                <TaskForm
                    initialValues={{
                        title: task.title,
                        description: task.description,
                        assignee: task.assignee,
                        priority: task.priority || "medium",
                    }}
                    onSubmit={handleSubmit}
                    onSuccess={onClose}
                    submitLabel="Save changes"
                />
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
            </DialogActions>
        </Dialog>
    );
}
