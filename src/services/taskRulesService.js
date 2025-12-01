import { STATUSES } from "../types/task.js";

const ROLE_TRANSITIONS = {
    'developer': {
        'backlog': ["in-progress"],
        'in-progress': ['qa'],
        'qa': [],
        'done': [],
    },
    'qa': {
        'backlog': [],
        'in-progress': [],
        'qa': ["done"],
        'done': [],
    },
    'admin': {
        'backlog': ['in-progress','qa', 'backlog', 'done'],
        'in-progress': ['in-progress','qa', 'backlog', 'done'],
        'qa': ['in-progress','qa', 'backlog', 'done'],
        'done': ['in-progress','qa', 'backlog', 'done'],
    },
};

function isValidStatus(status) {
    return STATUSES.includes(status);
}

export function canMoveTask({ role, fromStatus, toStatus }) {
    if (!role || !isValidStatus(fromStatus) || !isValidStatus(toStatus)) {
        return false;
    }

    const roleRules = ROLE_TRANSITIONS[role];
    if (!roleRules) return false;

    const allowedTargets = roleRules[fromStatus] || [];
    return allowedTargets.includes(toStatus);
}

export function validateTaskMove({ role, fromStatus, toStatus }) {
    if (!isValidStatus(fromStatus) || !isValidStatus(toStatus)) {
        return {
            allowed: false,
            reason: "Invalid status.",
        };
    }

    if (fromStatus === toStatus) {
        return {
            allowed: true,
            reason: null,
        };
    }

    const allowed = canMoveTask({ role, fromStatus, toStatus });

    if (!allowed) {
        return {
            allowed: false,
            reason: `Role "${role}" cannot move a task from "${fromStatus}" to "${toStatus}".`,
        };
    }

    return {
        allowed: true,
        reason: null,
    };
}