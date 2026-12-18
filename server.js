// Запуск из папки проекта: node server.js
const http = require('node:http');
const fs = require('node:fs');
const menu = require('./menu.json');
const types = {html: 'text/html', css: 'text/css', js: 'text/javascript', jpg: 'image/jpeg'};
const file = __dirname + '/orders.json';
let orders = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];

function validate(order) {
    for (const name of ['full_name', 'email', 'phone', 'delivery_address']) {
        if (!order[name]?.trim()) return 'Заполните обязательные поля';
    }
    if (order.delivery_type === 'now') order.delivery_time = '';
    else {
        const time = order.delivery_time;
        const now = new Date().toTimeString().slice(0, 5);
        if (order.delivery_type !== 'by_time' || !/^\d\d:[0-5][05]$/.test(time)
            || time < '07:00' || time > '23:00' || time < now) {
            return 'Выберите время с 07:00 до 23:00 с шагом 5 минут, не раньше текущего';
        }
    }
    if (!order.drink_id || !(order.main_course_id || (order.soup_id && order.salad_id))) {
        return 'Выберите одно из доступных комбо';
    }
    for (const category of ['soup', 'main', 'salad', 'drink', 'dessert']) {
        const id = order[category === 'main' ? 'main_course_id' : category + '_id'];
        if (id != null && !menu.some(dish => dish.id === id && dish.category === category)) {
            return 'Неверный номер блюда';
        }
    }
}

const server = http.createServer(async function (req, res) {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    function send(data, status = 200) {
        res.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify(data));
    }

    if (!path.startsWith('/labs/api/')) {
        const name = path === '/' ? 'index.html' : path.slice(1);
        const type = types[name.split('.').pop()];
        if (!/^[\w-]+\.(html|css|js|jpg)$/.test(name) || name === 'server.js') {
            return send({error: 'Файл не найден'}, 404);
        }
        return fs.readFile(__dirname + '/' + name, (error, data) => {
            if (error) return send({error: 'Файл не найден'}, 404);
            res.writeHead(200, {'Content-Type': type});
            res.end(data);
        });
    }

    const key = url.searchParams.get('api_key');
    if (!key) return send({error: 'Нужен api_key'}, 401);
    const [, , , resource, id] = path.split('/');
    const mine = orders.filter(item => item.key === key).map(item => item.order);
    const list = resource === 'dishes' ? menu : mine;
    const current = list.find(item => item.id === Number(id));
    if (!['orders', 'dishes'].includes(resource) || (id && !current)) {
        return send({error: 'Запись не найдена'}, 404);
    }
    if (req.method === 'GET') return send(id ? current : list);
    if (resource !== 'orders') return send({error: 'Меню доступно только для чтения'}, 405);

    try {
        let body = '';
        req.setEncoding('utf8');
        for await (const chunk of req) body += chunk;
        const data = JSON.parse(body || '{}');
        const now = new Date().toISOString();
        let result;
        let next = orders.slice();
        if (req.method === 'POST' && !id) {
            if (mine.length >= 10) return send({error: 'Можно хранить не более 10 заказов'}, 400);
            result = {...data, id: Date.now(), created_at: now, updated_at: now};
            next.push({key, order: result});
        } else if (req.method === 'PUT' && current) {
            result = {...current, updated_at: now};
            for (const field of ['full_name', 'email', 'phone', 'delivery_address',
                'delivery_type', 'delivery_time', 'comment']) {
                if (field in data) result[field] = data[field];
            }
            next = next.map(item => item.order === current ? {key, order: result} : item);
        } else if (req.method === 'DELETE' && current) {
            result = current;
            next = next.filter(item => item.order !== current);
        } else {
            return send({error: 'Неверный запрос'}, 405);
        }
        if (req.method !== 'DELETE') {
            const error = validate(result);
            if (error) return send({error}, 400);
        }
        fs.writeFileSync(file, JSON.stringify(next, null, 2));
        orders = next;
        send(result);
    } catch {
        send({error: 'Не удалось обработать заказ'}, 400);
    }
});

server.listen(3000, '127.0.0.1', () => console.log('http://127.0.0.1:3000'));
