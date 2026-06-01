import { state } from "../store/state.js";
import { CardList } from "../components/CardList.js";

export function Courses() {
    if (state.apiLoading) return `<p class="loading-text">Завантаження курсів...</p>`;
    if (state.apiError) return `<p class="error-api">${state.apiError}</p>`;

    const titles = ["JS для початківців", "React SPA", "REST API", "HTML/CSS", "Node.js", "Git"];
    
    const apiCards = state.apiCourses.map((c, i) => ({
        title: titles[i % titles.length],
        description: `Рейтинг курсу: ${c.rating}. Залишилось місць: ${c.stock}`,
        extra: `<p><strong>Ціна:</strong> ${c.price}$</p>`
    }));

    return `
        <section class="cards-section reveal visible">
            <div class="container">
                <h2>Курси програмування</h2>
                ${CardList({ items: apiCards, containerClass: "api-cards" })}
            </div>
        </section>
    `;
}