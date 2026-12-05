// 1. Генератор цитат «успешного успеха»
const quotes = [
    "Чтобы стать миллионером, нужно просто проснуться в 5 утра и подышать маткой!",
    "Я не продаю курс, я продаю состояние ресурса и ключ от Дубая.",
    "Твоя бедность — это просто твой выбор. Купи мой гайд за 99 990₽ и выбери богатство!",
    "Пока ты думаешь, мои ученики уже покупают третий Гелик на сдачу с кофе.",
    "Выйди из зоны комфорта, заложи квартиру и войди в поток изобилия!",
    "Я сам начинал с нуля: у меня было только 10 миллионов от папы и вера в себя."
];

const quoteBtn = document.getElementById('quote-btn');
const quoteText = document.getElementById('quote-text');

quoteBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.textContent = quotes[randomIndex];
});

// 2. Фейковый таймер «до конца скидки 99%» в шапке
let timeLeft = 300; // 5 минут (300 секунд)
const timerElement = document.getElementById('timer');

setInterval(() => {
    if (timeLeft <= 0) {
        timeLeft = 300; // Сбрасываем таймер обратно на 5 минут, когда дойдёт до нуля
    }
    
    const minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    
    // Добавляем нолик спереди, если секунд меньше 10 (например, 04:09)
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;
    
    timerElement.textContent = `${formattedMinutes}:${formattedSeconds}`;
    timeLeft--;
}, 1000);

// 3. Калькулятор «потенциального дохода»
const calcBtn = document.getElementById('calc-btn');
const hoursInput = document.getElementById('hours-input');
const profitResult = document.getElementById('profit-result');

calcBtn.addEventListener('click', () => {
    const hours = Number(hoursInput.value);
    
    if (hours > 0) {
        const fakeProfit = hours * 1500000;
        profitResult.textContent = `Твой гарантированный доход: ${fakeProfit.toLocaleString('ru-RU')} ₽ в секунду!`;
    } else {
        profitResult.textContent = "Введи хотя бы 1 час, чтобы войти в денежный поток!";
    }
});