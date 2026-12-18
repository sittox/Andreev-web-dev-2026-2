const form = document.querySelector('.order-form');

// Сначала проверяем состав ланча, затем поля формы.
form.noValidate = true;

function checkLunch(order) {
    if (!order.soup && !order.main && !order.salad && !order.drink && !order.dessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    if (!order.main && !order.salad && order.soup) {
        return 'Выберите главное блюдо/салат/стартер';
    }

    if (!order.main && !order.soup && order.salad) {
        return 'Выберите суп или главное блюдо';
    }

    if (!order.main && !order.soup && !order.salad) {
        return 'Выберите главное блюдо';
    }

    if (!order.drink) {
        return 'Выберите напиток';
    }

    return '';
}

function showNotification(message) {
    const dialog = document.createElement('dialog');
    dialog.className = 'notification';

    const text = document.createElement('p');
    text.textContent = message;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Окей';
    button.onclick = function () {
        dialog.close();
    };
    dialog.onclose = function () {
        dialog.remove();
    };

    dialog.append(text, button);
    document.body.append(dialog);
    dialog.showModal();
}

form.addEventListener('submit', function (event) {
    const message = checkLunch(selected);

    if (message) {
        event.preventDefault();
        showNotification(message);
    } else if (!form.reportValidity()) {
        event.preventDefault();
    }
});

