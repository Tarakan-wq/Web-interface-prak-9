// js/pages/Contacts.js
import { state } from "../store/state.js";

export function Contacts() {
    const applicationsHtml = state.applications.length > 0 ? `
        <div class="applications-section" style="margin-top: 40px;" aria-labelledby="applications-title">
            <h2 id="applications-title" style="text-align: center; margin-bottom: 20px;">Нові заявки</h2>
            <ul class="application-list">
                ${state.applications.map(app => `
                    <li class="application-item">
                        <h3>Нова заявка</h3>
                        <p><strong>Ім’я:</strong> ${app.name}</p>
                        <p><strong>Email:</strong> ${app.email}</p>
                        <p><strong>Повідомлення:</strong> ${app.message}</p>
                    </li>
                `).join('')}
            </ul>
        </div>
    ` : '';

    return `
        <section class="contact-section reveal visible" aria-labelledby="contacts-title">
            <div class="container">
                <h2 id="contacts-title">Контакти</h2>
                <form class="feedback-form" id="feedbackForm" novalidate>
                    <div class="form-group">
                        <label for="name">Ім’я <span aria-hidden="true" style="color: #dc2626;">*</span></label>
                        <input 
                            type="text" 
                            id="name" 
                            value="${state.formData.name}" 
                            placeholder="Введіть ім’я" 
                            required 
                            aria-required="true" 
                            aria-describedby="nameError"
                        >
                        <span class="error-message" id="nameError" aria-live="polite"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="email">Email <span aria-hidden="true" style="color: #dc2626;">*</span></label>
                        <input 
                            type="email" 
                            id="email" 
                            value="${state.formData.email}" 
                            placeholder="Введіть email" 
                            required 
                            aria-required="true" 
                            aria-describedby="emailError"
                        >
                        <span class="error-message" id="emailError" aria-live="polite"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="message">Повідомлення <span aria-hidden="true" style="color: #dc2626;">*</span></label>
                        <textarea 
                            id="message" 
                            rows="5" 
                            placeholder="Напишіть ваше повідомлення" 
                            required 
                            aria-required="true" 
                            aria-describedby="messageError charCounter"
                        >${state.formData.message}</textarea>
                        <div class="message-meta">
                            <span class="char-counter" id="charCounter" aria-live="polite">${state.formData.message.length} / 200</span>
                        </div>
                        <span class="error-message" id="messageError" aria-live="polite"></span>
                    </div>
                    
                    <div class="form-buttons">
                        <button type="submit" class="btn">Надіслати</button>
                        <button type="button" class="secondary-btn" id="clearBtn">Очистити</button>
                    </div>
                    <div class="success-message" id="successMessage" aria-live="polite">${state.successMessage}</div>
                </form>
                ${applicationsHtml}
            </div>
        </section>
    `;
}