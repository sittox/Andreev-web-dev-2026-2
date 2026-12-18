const modal = document.getElementById('modal');
const form = modal.querySelector('form');
const info = document.getElementById('info');
const submit = modal.querySelector('.submit-btn');
const cancel = document.getElementById('cancel');
let dishes = [];

cancel.onclick = modal.querySelector('.close').onclick = () => modal.close();

function showModal(action, order, summary) {
    const edit = action === 'Редактирование';
    const details = action === 'Подробнее';
    document.getElementById('title').textContent = action;
    document.getElementById('fields').hidden = !edit;
    cancel.hidden = details;
    submit.textContent = edit ? 'Сохранить' : 'Да';
    if (details) submit.textContent = 'Ок';
    form.noValidate = !edit;

    if (edit) {
        info.textContent = '';
        for (const input of document.querySelectorAll('#fields [name]')) {
            input.value = order[input.name] || '';
        }
        setupTime(form);
    } else if (details) {
        info.textContent = [
            'Дата оформления: ' + summary.date,
            'Имя: ' + order.full_name,
            'Телефон: ' + order.phone,
            'Email: ' + order.email,
            'Рассылка: ' + (order.subscribe ? 'да' : 'нет'),
            'Адрес: ' + order.delivery_address,
            'Доставка: ' + summary.time,
            'Комментарий: ' + (order.comment || 'нет'),
            'Состав заказа:',
            ...summary.items.map(dish => dish.name + ' ' + dish.price + ' ₽'),
            'Стоимость: ' + summary.total
        ].join('\n');
    } else {
        info.textContent = 'Вы уверены, что хотите удалить заказ?';
    }

    form.onsubmit = async function (event) {
        event.preventDefault();
        if (details) return modal.close();
        submit.disabled = true;
        try {
            const path = 'orders/' + order.id;
            if (edit) {
                await request(path, 'PUT', Object.fromEntries(new FormData(form)));
            } else {
                await request(path, 'DELETE');
            }
            modal.close();
            alert(edit ? 'Заказ успешно изменён' : 'Заказ успешно удалён');
            await loadOrders();
        } catch (error) {
            alert('Ошибка. ' + error.message);
        } finally {
            submit.disabled = false;
        }
    };
    modal.showModal();
}

async function loadOrders() {
    try {
        const orders = await request('orders');
        orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        const body = document.querySelector('tbody');
        body.replaceChildren();
        document.getElementById('empty').hidden = orders.length > 0;
        for (const order of orders) {
            const items = dishes.filter(dish => dish.id === order[fields[dish.category]]);
            const names = items.map(dish => dish.name).join(', ');
            const date = new Date(order.created_at).toLocaleString('ru-RU');
            const total = items.reduce((sum, dish) => sum + dish.price, 0) + ' ₽';
            const time = order.delivery_time || 'Как можно скорее (с 7:00 до 23:00)';
            const row = body.insertRow();
            for (const value of [body.rows.length, date, names, total, time]) {
                row.insertCell().textContent = value;
            }
            const actions = row.insertCell();
            for (const action of ['Подробнее', 'Редактирование', 'Удаление']) {
                const button = document.createElement('button');
                button.textContent = action;
                button.onclick = () => showModal(action, order, {date, items, total, time});
                actions.append(button);
            }
        }
    } catch (error) {
        alert('Не удалось загрузить заказы. ' + error.message);
    }
}

loadDishes().then(function (menu) {
    dishes = menu;
    loadOrders();
}).catch(error => alert('Ошибка загрузки меню. ' + error.message));
