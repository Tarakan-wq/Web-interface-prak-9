export function Card({ title, description, extra = "" }) {
    return `
        <article class="card">
            <h3>${title}</h3>
            <p>${description}</p>
            ${extra}
        </article>
    `;
}