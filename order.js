const cart = document.getElementById('cart');
const form = document.querySelector('.order-form');
let dishes = [];
let selected = {};

function showOrder() {
    let total = 0;
    const list = Object.values(selected);
    for (const dish of list) total += dish.price;
    document.getElementById('order-total-price').textContent = total + ' ₽';

    if (cart) {
        cart.replaceChildren();
        renderDishes(list, cart);
        document.getElementById('empty').hidden = list.length > 0;
        for (const category in fields) {
            const dish = selected[category];
            const text = document.getElementById('text-' + category);
            const empty = category === 'main' ? 'Не выбрано' : 'Не выбран';
            text.textContent = dish ? dish.name + ' ' + dish.price + ' ₽' : empty;
        }
    } else {
        document.getElementById('panel').hidden = list.length === 0;
        const link = document.getElementById('checkout');
        if (checkLunch(selected)) link.removeAttribute('href');
        else link.href = 'checkout.html';

        const ids = list.map(dish => dish.id);
        for (const card of document.querySelectorAll('.dish')) {
            card.classList.toggle('selected', ids.includes(Number(card.dataset.id)));
        }
    }
}

function restoreOrder() {
    const ids = JSON.parse(localStorage.getItem('lunch') || '[]');
    selected = {};
    for (const dish of dishes) {
        if (ids.includes(dish.id)) selected[dish.category] = dish;
    }
    showOrder();
}

document.addEventListener('click', function (event) {
    const button = event.target.closest('.dish button');
    if (!button) return;
    const id = Number(button.closest('.dish').dataset.id);
    const dish = dishes.find(item => item.id === id);
    if (cart) delete selected[dish.category];
    else selected[dish.category] = dish;

    const ids = Object.values(selected).map(item => item.id);
    if (ids.length) localStorage.setItem('lunch', JSON.stringify(ids));
    else localStorage.removeItem('lunch');
    showOrder();
});

async function sendOrder(event) {
    event.preventDefault();
    const message = checkLunch(selected);
    if (message) return showNotification(message);
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form));
    data.subscribe = Number(form.elements.subscribe.checked);
    for (const category in selected) {
        data[fields[category]] = selected[category].id;
    }

    const submit = form.querySelector('button');
    submit.disabled = true;
    try {
        await request('orders', 'POST', data);
        localStorage.removeItem('lunch');
        restoreOrder();
        form.reset();
        setupTime(form);
        showNotification('Заказ успешно оформлен');
    } catch (error) {
        showNotification('Ошибка оформления заказа. ' + error.message);
    } finally {
        submit.disabled = false;
    }
}

async function start() {
    if (form) {
        setupTime(form);
        form.onsubmit = sendOrder;
    }
    try {
        dishes = await loadDishes();
        if (!cart) renderDishes(dishes);
        restoreOrder();
    } catch (error) {
        showNotification('Не удалось загрузить меню. ' + error.message);
    }
}

window.onpageshow = function (event) {
    if (event.persisted) restoreOrder();
};
window.onstorage = restoreOrder;
start();
