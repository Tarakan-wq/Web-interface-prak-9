export function normalizePath(pathname) {
    if (!pathname || pathname === "") return "/";
    return pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
}

export const state = {
    currentPage: normalizePath(window.location.hash.slice(1) || "/"),
    formData: { name: "", email: "", message: "" },
    applications: [],
    successMessage: "",
    apiCourses: [],
    apiLoading: false,
    apiError: ""
};

export function setState(newState) {
    Object.assign(state, newState);
}