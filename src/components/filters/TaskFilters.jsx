// src/components/filters/TaskFilters.jsx
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

import { useTasks } from "../../context/TaskContext.jsx";

export function TaskFilters({ filters, onChange }) {
    const { tasks } = useTasks();

    const assignees = Array.from(
        new Set(
            tasks
                .map((t) => t.assignee)
                .filter((a) => a && a.trim() !== "")
        )
    ).sort((a, b) => a.localeCompare(b));

    const handleSearchChange = (event) => {
        onChange({
            ...filters,
            search: event.target.value,
        });
    };

    const handleAssigneeChange = (event) => {
        onChange({
            ...filters,
            assignee: event.target.value,
        });
    };

    return (
        <Box sx={{ mb: 2 }}>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems={{ xs: "stretch", sm: "center" }}
            >
                <TextField
                    label="Search by title or description"
                    size="small"
                    fullWidth
                    value={filters.search}
                    onChange={handleSearchChange}
                />

                <FormControl size="small" sx={{ minWidth: 180 }}>
                    <InputLabel id="assignee-filter-label">Assignee</InputLabel>
                    <Select
                        labelId="assignee-filter-label"
                        label="Assignee"
                        value={filters.assignee}
                        onChange={handleAssigneeChange}
                    >
                        <MenuItem value="all">All</MenuItem>
                        {assignees.map((name) => (
                            <MenuItem key={name} value={name}>
                                {name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Stack>
        </Box>
    );
}
