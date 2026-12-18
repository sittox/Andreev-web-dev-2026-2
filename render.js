// 1. Сортируем копию массива по названию (по алфавиту)
// 2. Для каждого блюда создаём карточку и добавляем её в нужную секцию

function renderDishes(list, cart) {
    const sorted = list.slice().sort(function (a, b) {
        return a.name.localeCompare(b.name, 'ru');
    });

    for (const dish of sorted) {
        const card = document.createElement('div');
        card.className = 'dish';
        card.dataset.dish = dish.keyword;
        card.dataset.id = dish.id;
        card.dataset.kind = dish.kind;

        card.innerHTML =
            '<img src="' + dish.image + '" alt="' + dish.name + '">' +
            '<p class="price">' + dish.price + '₽</p>' +
            '<p class="name">' + dish.name + '</p>' +
            '<p class="weight">' + dish.count + '</p>' +
            '<button type="button">' + (cart ? 'Удалить' : 'Добавить') + '</button>';

        const section = cart || document.querySelector('[data-category="' + dish.category + '"]');
        section.append(card);
    }
}


// У каждой категории свои фильтры. Карточки остаются на странице.
for (const filters of document.querySelectorAll('.filters')) {
    const grid = filters.nextElementSibling;

    filters.addEventListener('click', function (event) {
        const button = event.target.closest('button');
        if (!button) return;

        const previous = filters.querySelector('.active');
        if (previous) previous.classList.remove('active');

        // Повторный клик сбрасывает фильтр.
        if (previous !== button) button.classList.add('active');

        for (const card of grid.children) {
            card.hidden = previous !== button && card.dataset.kind !== button.dataset.kind;
        }
    });
}
