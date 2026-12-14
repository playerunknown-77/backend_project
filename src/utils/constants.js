export const UserRoleEnum={
    ADMIN: "admin",
    PROJECT_ADMIN: "project_admin",
    MEMBER: "member"
}
//Uses Object.values(...) to extract just the values from UserRoleEnum into a plain JavaScript array:
export const AvailableUserRole=Object.values(UserRoleEnum);

export const TaskStatusEnum={
    TODO:"todo",
    IN_PROGRESS:"in_progress",
    DONE:"done"
}

export const AvailableTaskStatus=Object.values(TaskStatusEnum);