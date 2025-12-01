import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";

export function ConfirmDeleteDialog({ open, onClose, onConfirm }) {
    const handleConfirm = () => {
        onConfirm();
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Delete this task?</DialogTitle>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={handleConfirm} color="error" variant="contained">
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
    );
}
