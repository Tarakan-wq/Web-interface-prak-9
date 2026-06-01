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

const listeners = [];
export function subscribe(listener) { listeners.push(listener); }

export function setState(newState) {
    Object.assign(state, newState);
    listeners.forEach(listener => listener());
}

export function updateFormField(field, value) {
    state.formData[field] = value;
    listeners.forEach(listener => listener());
}

//функція
export function addApplication(application) {
    state.applications.push(application);
    state.successMessage = "Форму успішно відправлено. Заявку додано до списку.";
    
    state.formData = {
        name: "",
        email: "",
        message: ""
    };
    
    listeners.forEach(listener => listener());
}