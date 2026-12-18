let dishes = [];

async function loadDishes() {
    try {
        const response = await fetch('/labs/api/dishes');
        if (!response.ok) throw new Error('Не удалось загрузить меню');
        dishes = await response.json();
        renderDishes();
        for (const filters of document.querySelectorAll('.filters')) {
            const active = filters.querySelector('.active');
            if (active) {
                for (const card of filters.nextElementSibling.children) {
                    card.hidden = card.dataset.kind !== active.dataset.kind;
                }
            }
        }
    } catch (error) {
        showNotification(error.message);
    }
    
}
