import { useState, useMemo, useEffect } from "react";

import { TaskProvider } from "./context/TaskContext.jsx";
import { RoleProvider } from "./context/RoleContext.jsx";
import { NotificationProvider } from "./context/NotificationContext.jsx";

import { Board } from "./components/layout/Board.jsx";
import { TaskDialog } from "./components/dialogs/TaskDialog.jsx";
import { RoleSelector } from "./components/roles/RoleSelector.jsx";
import { TaskFilters } from "./components/filters/TaskFilters.jsx";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const THEME_STORAGE_KEY = "kanban-theme-mode";

function App() {
  const [filters, setFilters] = useState({
    search: "",
    assignee: "all",
  });
  const [mode, setMode] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark") {
        return stored;
      }

      if (window.matchMedia) {
        const prefersDark = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;
        return prefersDark ? "dark" : "light";
      }
    }

    return "dark";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    }
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
      }),
    [mode]
  );

  const toggleTheme = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <TaskProvider>
      <RoleProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />

          <NotificationProvider>
            <AppBar position="static">
              <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  Kanban Board
                </Typography>

                <Tooltip title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
                  <IconButton color="inherit" onClick={toggleTheme} sx={{ mr: 1 }}>
                    {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
                  </IconButton>
                </Tooltip>

                <RoleSelector />
                <TaskDialog />
              </Toolbar>
            </AppBar>

            <Container maxWidth="xl">
              <Box sx={{ mt: 3, mb: 3 }}>
                <TaskFilters filters={filters} onChange={setFilters} />

                <Board filters={filters} />
              </Box>
            </Container>
          </NotificationProvider>
        </ThemeProvider>
      </RoleProvider>
    </TaskProvider>
  );
}

export default App;
