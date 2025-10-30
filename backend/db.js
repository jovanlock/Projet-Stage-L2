const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'postgres123',
    database: process.env.DB_NAME || 'entreprise',
    port: process.env.DB_PORT || 5432
});

pool.on('connect', () => {
    console.log('Connecté à PostgreSQL');
});

pool.on('error', (err) => {
    console.error('Erreur inattendue sur le client PostgreSQL', err);
    process.exit(-1);
});

module.exports = pool;
