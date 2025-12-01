import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Tooltip from "@mui/material/Tooltip";
import DeveloperModeIcon from "@mui/icons-material/DeveloperMode";
import SecurityIcon from "@mui/icons-material/Security";
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

import { useRole } from "../../context/RoleContext.jsx";

export function RoleSelector() {
    const { currentRole, setCurrentRole } = useRole();

    const handleChange = (_event, newRole) => {
        if (!newRole) return;
        setCurrentRole(newRole);
    };

    return (
        <ToggleButtonGroup
            size="small"
            value={currentRole}
            exclusive
            onChange={handleChange}
            sx={{ mr: 2 }}
        >
            <Tooltip title="Developer">
                <ToggleButton value="developer">
                    <DeveloperModeIcon fontSize="small" />
                </ToggleButton>
            </Tooltip>

            <Tooltip title="QA">
                <ToggleButton value="qa">
                    <SecurityIcon fontSize="small" />
                </ToggleButton>
            </Tooltip>

            <Tooltip title="Admin">
                <ToggleButton value="admin">
                    <AdminPanelSettingsIcon fontSize="medium" />
                </ToggleButton>
            </Tooltip>
        </ToggleButtonGroup>
    );
}
