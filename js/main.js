// js/main.js
import { state, setState, normalizePath } from "./store/state.js";
import { getPageContent } from "./router.js";
import { fetchCourses } from "./services/api.js";
import { Header } from "./components/Header.js";
import { Navigation } from "./components/Navigation.js";
import { Footer } from "./components/Footer.js";
import { debounce } from "./utils.js";

async function loadCourses() {
    setState({ apiLoading: true, apiError: "" });
    renderApp(); 
    
    try {
        const data = await fetchCourses();
        setState({ apiCourses: data, apiLoading: false });
    } catch (e) {
        setState({ apiError: "Помилка API", apiLoading: false });
    }
    
    if (state.currentPage === "/courses") renderApp(); 
}

async function renderApp() {
    const app = document.getElementById("app");
    if (!app) return;

    if (!document.getElementById("layout")) {
        app.innerHTML = `
            <div id="layout">
                ${Header()}
                <div id="nav-container"></div>
                <main class="main" id="main-content"></main>
                ${Footer()}
            </div>
        `;
    }

    document.getElementById("nav-container").innerHTML = Navigation({ currentPath: state.currentPage });
    
    const mainContent = document.getElementById("main-content");
    // Оптимізація Accessibility: додано динамічний статус завантаження для скрінрідерів
    mainContent.innerHTML = '<div class="loading-text" role="status" aria-live="polite">Завантаження...</div>'; 
    mainContent.innerHTML = await getPageContent(state.currentPage);
    
    bindEvents();
}

function bindEvents() {
    document.querySelectorAll("[data-link]").forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            const path = link.getAttribute("href").replace("#", "");
            window.location.hash = path;
            setState({ currentPage: path, successMessage: "" });
            renderApp();
            if (path === "/courses") loadCourses();
        };
    });

    const goBtn = document.getElementById("goContactsBtn");
    if (goBtn) goBtn.onclick = () => { 
        window.location.hash = "/contacts"; 
        setState({currentPage: "/contacts"}); 
        renderApp(); 
    };

    const form = document.getElementById("feedbackForm");
    if (form) {
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");
        const charCounter = document.getElementById("charCounter");
        const successMsg = document.getElementById("successMessage");
        
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");

        const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nameInput) {
            nameInput.oninput = debounce((e) => {
                state.formData.name = e.target.value;
                if (e.target.value.trim().length > 0 && e.target.value.trim().length < 2) {
                    nameInput.classList.add("input-error");
                    nameError.textContent = "Ім’я повинно містити щонайменше 2 символи.";
                } else {
                    nameInput.classList.remove("input-error");
                    nameError.textContent = "";
                }
            }, 300);
        }

        if (emailInput) {
            emailInput.oninput = debounce((e) => {
                state.formData.email = e.target.value;
                if (e.target.value.trim().length > 0 && !EMAIL_PATTERN.test(e.target.value.trim())) {
                    emailInput.classList.add("input-error");
                    emailError.textContent = "Введіть коректний email.";
                } else {
                    emailInput.classList.remove("input-error");
                    emailError.textContent = "";
                }
            }, 300);
        }
        
        if (messageInput) {
            messageInput.oninput = debounce((e) => {
                let val = e.target.value;
                if (val.length > 200) {
                    val = val.slice(0, 200);
                    e.target.value = val;
                }
                state.formData.message = val;
                if (charCounter) charCounter.textContent = `${val.length} / 200`;
                
                if (val.trim().length > 0 && val.trim().length < 10) {
                    messageInput.classList.add("input-error");
                    messageError.textContent = "Мінімум 10 символів.";
                } else {
                    messageInput.classList.remove("input-error");
                    messageError.textContent = "";
                }
            }, 300);
        }

        form.onsubmit = (e) => {
            e.preventDefault();
            const name = state.formData.name.trim();
            const email = state.formData.email.trim();
            const message = state.formData.message.trim();

            let isValid = name.length >= 2 && EMAIL_PATTERN.test(email) && message.length >= 10;

            if (isValid) {
                state.applications.push({ name, email, message });
                state.successMessage = "Форму успішно відправлено.";
                state.formData = { name: "", email: "", message: "" };
                renderApp(); 
            } else {
                successMsg.textContent = "Будь ласка, заповніть усі поля коректно.";
                successMsg.style.color = "#dc2626";
            }
        };

        const clearBtn = document.getElementById("clearBtn");
        if (clearBtn) clearBtn.onclick = () => {
            state.formData = {name:"", email:"", message:""};
            state.successMessage = "";
            renderApp();
        };
    }
}

window.onhashchange = () => {
    const path = normalizePath(window.location.hash.slice(1) || "/");
    setState({ currentPage: path, successMessage: "" });
    renderApp();
    if (path === "/courses") loadCourses();
};

if (state.currentPage === "/courses") loadCourses();
renderApp();