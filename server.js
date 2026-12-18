const http = require('node:http');
const fs = require('node:fs');
const menu = require('./menu.json');
const types = {html: 'text/html', css: 'text/css', js: 'text/javascript', jpg: 'image/jpeg'};

http.createServer(function (req, res) {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/labs/api/dishes' && req.method === 'GET') {
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        return res.end(JSON.stringify(menu));
    }
    const name = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    if (!/^[\w-]+\.(html|css|js|jpg)$/.test(name) || name === 'server.js') {
        res.writeHead(404);
        return res.end('Not found');
    }
    fs.readFile(__dirname + '/' + name, (error, data) => {
        if (error) {
            res.writeHead(404);
            return res.end('Not found');
        }
        res.writeHead(200, {'Content-Type': types[name.split('.').pop()]});
        res.end(data);
    });
}).listen(3000, '127.0.0.1', () => console.log('http://127.0.0.1:3000'));
