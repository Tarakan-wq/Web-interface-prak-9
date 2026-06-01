// js/components/Navigation.js
export function Navigation({ currentPath }) {
    const links = [
        { path: "/", label: "Головна" },
        { path: "/about", label: "Про платформу" },
        { path: "/contacts", label: "Контакти" },
        { path: "/courses", label: "Курси API" }
    ];

    return `
        <nav class="nav" aria-label="Головне меню">
            <div class="container nav-container">
                ${links.map(link => `
                    <a href="#${link.path}" 
                       data-link 
                       class="${currentPath === link.path ? 'active-link' : ''}"
                       ${currentPath === link.path ? 'aria-current="page"' : ''}>
                        ${link.label}
                    </a>
                `).join('')}
            </div>
        </nav>
    `;
}