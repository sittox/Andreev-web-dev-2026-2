// выбрано сейчас
const selected = { soup: null, main: null, salad: null, drink: null, dessert: null };

// если ничего не выбрано
const emptyText = {
    soup: 'Блюдо не выбрано',
    main: 'Блюдо не выбрано',
    salad: 'Блюдо не выбрано',
    dessert: 'Десерт не выбран',
    drink: 'Напиток не выбран'
};

// Перерисовывает блок "Ваш заказ"
function showOrder() {
    const nothing = Object.values(selected).every(function (dish) {
        return dish === null;
    });

    document.getElementById('order-empty').hidden = !nothing;
    document.getElementById('order-details').hidden = nothing;

    let total = 0;

    for (const category in selected) {
        const dish = selected[category];
        const text = document.getElementById('text-' + category);
        const input = document.getElementById('input-' + category);

        if (dish) {
            text.textContent = dish.name + ' ' + dish.price + '₽';
            input.value = dish.keyword;   // уходит на сервер
            total = total + dish.price;
        } else {
            text.textContent = emptyText[category];
            input.value = '';
        }
    }

    document.getElementById('order-total-price').textContent = total + '₽';
}

// клик по кнопке "Добавить"
document.addEventListener('click', function (event) {
    const card = event.target.closest('.dish');

    if (!card || event.target.tagName !== 'BUTTON') {
        return;
    }

    // находим блюдо в массиве
    const dish = dishes.find(function (d) {
        return d.keyword === card.dataset.dish;
    });

    selected[dish.category] = dish;

    // рамка: снимаем со всех карточек этой категории и ставим на нажатую
    const cards = document.querySelectorAll('[data-category="' + dish.category + '"] .dish');
    cards.forEach(function (c) {
        c.classList.remove('selected');
    });
    card.classList.add('selected');

    showOrder();
});

// Время доставки: поле доступно, только если выбрано "К указанному времени"
const timeInput = document.getElementById('delivery-time');

document.querySelectorAll('input[name="delivery_type"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
        const byTime = document.querySelector('input[name="delivery_type"]:checked').value === 'by_time';
        timeInput.disabled = !byTime;
        timeInput.required = byTime;
    });
});

showOrder();