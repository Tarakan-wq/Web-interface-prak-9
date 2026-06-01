import { Card } from "./Card.js";

export function CardList({ items, containerClass = "" }) {
    return `
        <div class="cards ${containerClass}">
            ${items.map(item => Card(item)).join('')}
        </div>
    `;
}