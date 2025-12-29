import './styles/main.css';
import { initApp } from './app/app';

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM загружен, запускаем приложение...');
    initApp();

    const container = document.getElementById('courses-container');
    if (container) {
        const button = document.createElement('button');
        button.textContent = 'Тестовая кнопка';
        button.style.padding = '10px 20px';
        button.style.marginTop = '20px';
        button.addEventListener('click', () => {
            alert('Вы нажали кнопку');
        });
        container.appendChild(button);
    }
});