import { useDraggable } from "@dnd-kit/core";
import Box from "@mui/material/Box";

import { TaskCard } from "./TaskCard.jsx";

export function DraggableTaskCard({ task, isActive = false }) {
    const { attributes, listeners, setNodeRef } = useDraggable({
        id: task.id,
        data: {
            taskId: task.id,
            status: task.status,
        },
    });

    return (
        <Box
            ref={setNodeRef}
            style={{
                opacity: isActive ? 0 : 1,
                cursor: "grab",
            }}
            {...listeners}
            {...attributes}
        >
            <TaskCard task={task} />
        </Box>
    );
}


