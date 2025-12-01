import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import { STATUS_LABELS } from "../../config/board.js";

const PRIORITY_COLORS = {
    low: "#42a5f5",
    medium: "#ffb300",
    high: "#ef5350",
};


export function TaskDetailsDialog({ open, task, onClose, onEdit, onDelete }) {
    if (!task) return null;

    const createdDate = new Date(task.createdAt);
    const priorityColor = PRIORITY_COLORS[task.priority] || "#9e9e9e";

    const handleEdit = () => {
        if (onEdit) onEdit(task);
    };

    const handleDelete = () => {
        if (onDelete) onDelete(task);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Task details</DialogTitle>

            <DialogContent dividers>
                <Stack spacing={2}>
                    <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                            Title
                        </Typography>
                        <Typography variant="h6">{task.title}</Typography>
                    </Box>

                    {task.description && (
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary">
                                Description
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{ whiteSpace: "pre-wrap" }}
                            >
                                {task.description}
                            </Typography>
                        </Box>
                    )}

                    <Stack direction="row" spacing={2}>
                        <Box>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                            >
                                Assignee
                            </Typography>
                            {task.assignee ? (
                                <Chip label={task.assignee} size="small" />
                            ) : (
                                <Typography variant="body2">
                                    Unassigned
                                </Typography>
                            )}
                        </Box>

                        <Box>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                            >
                                Status
                            </Typography>
                            <Chip
                                label={STATUS_LABELS[task.status] || task.status}
                                size="small"
                            />
                        </Box>

                        <Box>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                            >
                                Priority
                            </Typography>
                            <Chip
                                label={task.priority}
                                size="small"
                                sx={{
                                    bgcolor: priorityColor,
                                    color: "#fff",
                                    fontWeight: 600,
                                    textTransform: "capitalize",
                                }}
                            />
                        </Box>
                    </Stack>

                    <Box>
                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >
                            Created at
                        </Typography>
                        <Typography variant="body2">
                            {createdDate.toLocaleString()}
                        </Typography>
                    </Box>
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleDelete} color="error" variant="contained">
                    Delete
                </Button>
                <Button onClick={handleEdit} color="primary" variant="contained">
                    Edit
                </Button>
                <Button onClick={onClose}>Close</Button>
            </DialogActions>
        </Dialog>
    );
}
