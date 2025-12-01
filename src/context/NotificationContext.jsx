import { createContext, useContext, useState, useCallback } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
    const [state, setState] = useState({
        open: false,
        message: "",
        severity: "info",
    });

    const showNotification = useCallback((message, severity = "info") => {
        setState({
            open: true,
            message,
            severity,
        });
    }, []);

    const handleClose = (_event, reason) => {
        if (reason === "clickaway") return;
        setState((prev) => ({ ...prev, open: false }));
    };

    const value = {
        showNotification,
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}

            <Snackbar
                open={state.open}
                autoHideDuration={3000}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={handleClose}
                    severity={state.severity}
                    sx={{ width: "100%" }}
                    variant="filled"
                >
                    {state.message}
                </Alert>
            </Snackbar>
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const ctx = useContext(NotificationContext);
    if (!ctx) {
        throw new Error("useNotification must be used within a NotificationProvider");
    }
    return ctx;
}
