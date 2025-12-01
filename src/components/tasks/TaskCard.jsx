import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

import { STATUS_COLORS } from "../../config/board.js";

const PRIORITY_COLORS = {
    low: "#42a5f5",
    medium: "#ffb300",
    high: "#ef5350",
};

export function TaskCard({ task }) {
    const createdDate = new Date(task.createdAt);

    const statusColor = STATUS_COLORS[task.status] || "#9e9e9e";
    const priorityColor = PRIORITY_COLORS[task.priority] || "#9e9e9e";

    return (
        <Card
            variant="outlined"
            sx={{
                mb: 1.5,
                maxWidth: '100%',
                borderLeft: `4px solid ${statusColor}`,
                "&:hover": {
                    boxShadow: 3,
                },
            }}
        >
            <CardContent>
                <Stack spacing={1}>
                    <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            noWrap
                        >
                            {task.title}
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
                    </Stack>

                    {task.description && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            noWrap
                        >
                            {task.description}
                        </Typography>
                    )}

                    <Stack direction="row" spacing={1} alignItems="center">
                        {task.assignee && (
                            <Chip
                                size="small"
                                label={task.assignee}
                                sx={{ maxWidth: "50%" }}
                            />
                        )}

                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ ml: "auto" }}
                        >
                            {createdDate.toLocaleDateString()}
                        </Typography>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
}
