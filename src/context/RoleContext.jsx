import { createContext, useContext, useEffect, useState } from "react";
import { ROLES } from "../types/task.js";
import { loadFromStorage, saveToStorage } from "../utils/storage.js";

const ROLE_STORAGE_KEY = "kanban_current_role";

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
    const [currentRole, setCurrentRole] = useState(() => {
        const stored = loadFromStorage(ROLE_STORAGE_KEY, "developer");
        if (ROLES.includes(stored)) return stored;
        return "developer";
    });

    useEffect(() => {
        saveToStorage(ROLE_STORAGE_KEY, currentRole);
    }, [currentRole]);

    const value = {
        currentRole,
        setCurrentRole,
    };

    return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
    const ctx = useContext(RoleContext);
    if (!ctx) {
        throw new Error("useRole must be used within a RoleProvider");
    }
    return ctx;
}
