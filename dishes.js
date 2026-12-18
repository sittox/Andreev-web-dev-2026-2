const apiUrl = '/labs/api/';
const fields = {
    soup: 'soup_id',
    main: 'main_course_id',
    salad: 'salad_id',
    drink: 'drink_id',
    dessert: 'dessert_id'
};

async function request(path, method = 'GET', data) {
    const response = await fetch(apiUrl + path + '?api_key=' + getKey(), {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    return result;
}

// Для локального сервера у каждого браузера свой ключ.
function getKey() {
    let key = document.cookie.split('; ').find(item => item.startsWith('lunchKey='));
    if (key) return key.split('=')[1];

    const id = crypto.randomUUID();
    document.cookie = 'lunchKey=' + id + '; Max-Age=31536000; SameSite=Strict; Path=/';
    return id;
}

async function loadDishes() {
    return await request('dishes');
}

function setupTime(form) {
    const time = form.elements.delivery_time;
    function update() {
        const byTime = form.elements.delivery_type.value === 'by_time';
        time.disabled = !byTime;
        time.required = byTime;
    }
    form.onchange = update;
    update();
}
