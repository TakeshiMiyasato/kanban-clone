import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import { useDroppable } from "@dnd-kit/core";

import { DraggableTaskCard } from "../tasks/DraggableTaskCard.jsx";
import { STATUS_COLORS } from "../../config/board.js";

export function Column({ id, title, tasks, activeId = null }) {
    const { setNodeRef, isOver } = useDroppable({ id });

    const statusColor = STATUS_COLORS[id] || "#9e9e9e";

    return (
        <Paper
            ref={setNodeRef}
            elevation={3}
            sx={{
                p: 2,
                height: "100%",
                minWidth: '300px',
                maxWidth: '300px',
                display: "flex",
                flexDirection: "column",
                backgroundColor: (theme) =>
                    isOver
                        ? theme.palette.action.hover
                        : theme.palette.mode === "dark"
                            ? theme.palette.background.paper
                            : "#f7f7f7",
                transition: "background-color 0.15s ease, box-shadow 0.15s ease",
                borderTop: `3px solid ${statusColor}`,
            }}
        >
            <Box
                sx={{
                    mb: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Typography variant="h6" fontSize={16}>
                    {title}
                </Typography>
                <Typography
                    variant="body2"
                    sx={{
                        px: 1.2,
                        py: 0.2,
                        borderRadius: 10,
                        backgroundColor: statusColor,
                        color: "#fff",
                        fontWeight: 600,
                    }}
                >
                    {tasks.length}
                </Typography>
            </Box>

            <Divider sx={{ mb: 1.5 }} />

            <Box sx={{ flex: 1, overflowY: "auto" }}>
                <Stack spacing={1.5}>
                    {tasks.map((task) => (
                        <DraggableTaskCard
                            key={task.id}
                            task={task}
                            isActive={activeId === task.id}
                        />
                    ))}
                </Stack>

                {tasks.length === 0 && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1, fontStyle: "italic" }}
                    >
                        No tasks yet.
                    </Typography>
                )}
            </Box>
        </Paper>
    );
}
