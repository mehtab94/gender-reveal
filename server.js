const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Simple in-memory database (will persist to JSON file)
const DB_FILE = path.join(__dirname, 'votes.json');

// Initialize database
let database = { votes: [] };

// Load existing data if available
if (fs.existsSync(DB_FILE)) {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        database = JSON.parse(data);
    } catch (err) {
        console.log('Starting with fresh database');
    }
}

// Save database to file
function saveDatabase() {
    fs.writeFileSync(DB_FILE, JSON.stringify(database, null, 2));
}

// MIME types for static files
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // API: POST /api/vote
    if (pathname === '/api/vote' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                const vote = {
                    id: Date.now(),
                    guestName: data.guestName,
                    vote: data.vote,
                    nameSuggestions: data.nameSuggestions || [],
                    timestamp: new Date().toISOString()
                };
                database.votes.push(vote);
                saveDatabase();
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, vote }));
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: err.message }));
            }
        });
        return;
    }

    // API: GET /api/stats
    if (pathname === '/api/stats' && req.method === 'GET') {
        const stats = {
            total: database.votes.length,
            boyVotes: database.votes.filter(v => v.vote === 'boy').length,
            girlVotes: database.votes.filter(v => v.vote === 'girl').length,
            allSuggestions: database.votes.flatMap(v => v.nameSuggestions).filter(Boolean)
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(stats));
        return;
    }

    // Serve static files
    let filePath = pathname === '/' ? '/index.html' : pathname;
    filePath = path.join(__dirname, 'public', filePath);

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 Not Found</h1>');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + err.code);
            }
        } else {
            const ext = path.extname(filePath);
            const contentType = mimeTypes[ext] || 'application/octet-stream';
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🎉 Gender Reveal server running at http://localhost:${PORT}`);
    console.log(`📊 Database: ${DB_FILE}`);
});
