import { STATUSES } from "../types/task.js";

export const STATUS_LABELS = {
    "backlog": "Backlog",
    "in-progress": "In Progress",
    "qa": "QA",
    "done": "Done",
};

export const STATUS_COLORS = {
    "backlog": "#42a5f5",
    "in-progress": "#ffb300",
    "qa": "#ab47bc",
    "done": "#66bb6a",
};

export const BOARD_COLUMNS = STATUSES.map((status) => ({
    id: status,
    label: STATUS_LABELS[status] ?? status,
    color: STATUS_COLORS[status] ?? "#9e9e9e",
}));
