const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

// Configuración del servidor HTTP
const server = http.createServer((req, res) => {
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
        case '.json':
            contentType = 'application/json';
            break;
        case '.png':
            contentType = 'image/png';
            break;
        case '.jpg':
            contentType = 'image/jpg';
            break;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if(error.code === 'ENOENT') {
                res.writeHead(404);
                res.end('Archivo no encontrado');
            } else {
                res.writeHead(500);
                res.end('Error del servidor: ' + error.code);
            }
        } else {
            // Inyectar script de recarga en vivo solo para archivos HTML
            if (contentType === 'text/html') {
                content = Buffer.from(content.toString() + `
                <script>
                    const socket = new WebSocket('ws://localhost:8080');
                    socket.onmessage = function(event) {
                        if (event.data === 'reload') {
                            window.location.reload();
                        }
                    };
                </script>
                `);
            }
            
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

// Configuración del servidor WebSocket
const wss = new WebSocket.Server({ port: 8080 });
let clients = [];

wss.on('connection', (ws) => {
    clients.push(ws);
    
    ws.on('close', () => {
        clients = clients.filter(client => client !== ws);
    });
});

// Vigilar cambios en archivos
const watchFiles = () => {
    const watchOptions = { recursive: true };
    
    fs.watch('.', watchOptions, (eventType, filename) => {
        if (filename && (filename.endsWith('.html') || filename.endsWith('.css') || filename.endsWith('.js'))) {
            console.log(`Archivo modificado: ${filename}`);
            clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send('reload');
                }
            });
        }
    });
};

// Iniciar servidor
server.listen(3000, () => {
    console.log('Servidor ejecutándose en http://localhost:3000/');
    watchFiles();
});