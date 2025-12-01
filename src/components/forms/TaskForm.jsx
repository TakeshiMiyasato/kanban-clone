import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    taskSchema,
    defaultTaskValues,
} from "../../validation/taskValidation.js";
import { PRIORITIES } from "../../types/task.js";

import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

export function TaskForm({
    initialValues,
    onSubmit,
    onSuccess,
    submitLabel = "Create Task",
}) {
    const values = initialValues
        ? { ...defaultTaskValues, ...initialValues }
        : defaultTaskValues;

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
        watch,
        setValue,
    } = useForm({
        defaultValues: values,
        resolver: zodResolver(taskSchema),
        mode: "onBlur",
    });

    const priority = watch("priority");

    const handleFormSubmit = (data) => {
        onSubmit(data);

        if (!initialValues) {
            reset(defaultTaskValues);
        }

        if (onSuccess) {
            onSuccess();
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
            <Stack spacing={2}>
                <Typography variant="subtitle1" fontWeight={600}>
                    Task information
                </Typography>

                <TextField
                    label="Title"
                    size="small"
                    fullWidth
                    {...register("title")}
                    error={!!errors.title}
                    helperText={errors.title?.message}
                />

                <TextField
                    label="Description"
                    size="small"
                    fullWidth
                    multiline
                    minRows={2}
                    {...register("description")}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                />

                <TextField
                    label="Assignee"
                    size="small"
                    fullWidth
                    {...register("assignee")}
                    error={!!errors.assignee}
                    helperText={errors.assignee?.message}
                />

                <FormControl size="small" fullWidth>
                    <InputLabel>Priority</InputLabel>
                    <Select
                        value={priority}
                        label="Priority"
                        onChange={(e) => setValue("priority", e.target.value)}
                    >
                        {PRIORITIES.map((p) => (
                            <MenuItem key={p} value={p}>
                                {p.charAt(0).toUpperCase() + p.slice(1)}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                    <Button type="submit" variant="contained" disabled={isSubmitting}>
                        {submitLabel}
                    </Button>
                </Box>
            </Stack>
        </Box>
    );
}
