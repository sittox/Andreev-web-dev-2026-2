// 1. Сортируем копию массива по названию (по алфавиту)
// 2. Для каждого блюда создаём карточку и добавляем её в нужную секцию

function renderDishes() {
    const sorted = dishes.slice().sort(function (a, b) {
        return a.name.localeCompare(b.name, 'ru');
    });

    for (const dish of sorted) {
        const card = document.createElement('div');
        card.className = 'dish';
        card.dataset.dish = dish.keyword;

        card.innerHTML =
            '<img src="' + dish.image + '.jpg" alt="' + dish.name + '">' +
            '<p class="price">' + dish.price + '₽</p>' +
            '<p class="name">' + dish.name + '</p>' +
            '<p class="weight">' + dish.count + '</p>' +
            '<button type="button">Добавить</button>';

        const section = document.querySelector('[data-category="' + dish.category + '"]');
        section.append(card);
    }
}

renderDishes();