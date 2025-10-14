const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'entreprise'
});

connection.connect(err => {
    if(err) throw err;
    console.log('Connecté à MySQL');
});

module.exports = connection;
