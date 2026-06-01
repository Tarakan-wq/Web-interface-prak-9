// js/pages/Home.js
import { CardList } from "../components/CardList.js";

export function Home() {
    const advantages = [
        { title: "Сучасні курси", description: "Актуальні навчальні матеріали та практичні завдання." },
        { title: "Гнучкий графік", description: "Навчання у власному темпі." },
        { title: "Підтримка", description: "Допомога викладачів під час навчання." }
    ];

    return `
        <section class="hero reveal visible">
            <div class="container">
                <picture>
                    <source srcset="img/banner.webp" type="image/webp">
                    <img src="img/banner.jpg" alt="EduPlatform Banner" loading="lazy" width="800" height="400" style="max-width: 100%; height: auto; border-radius: 20px; margin-bottom: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                </picture>
                
                <h2>Ласкаво просимо до EduPlatform</h2>
                <p>Онлайн-платформа для сучасного навчання та професійного зростання.</p>
                <button class="btn" id="goContactsBtn">Зв’язатися з нами</button>
            </div>
        </section>
        <section class="cards-section reveal visible">
            <div class="container">
                <h2>Наші переваги</h2>
                ${CardList({ items: advantages })}
            </div>
        </section>
    `;
}