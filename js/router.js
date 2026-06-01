// js/router.js
const routes = {
    "/": () => import("./pages/Home.js").then(m => m.Home()),
    "/about": () => import("./pages/About.js").then(m => m.About()),
    "/contacts": () => import("./pages/Contacts.js").then(m => m.Contacts()),
    "/courses": () => import("./pages/Courses.js").then(m => m.Courses())
};

export async function getPageContent(path) {
    const render = routes[path] || (() => Promise.resolve("<h2>404 - Сторінку не знайдено</h2>"));
    return await render(); // Повертаємо проміс
}