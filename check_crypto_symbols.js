const db = require('./src/config/db');

async function checkCryptoSymbols() {
    try {
        const [rows] = await db.execute(`
            SELECT symbol FROM market_group_items mgi 
            JOIN market_groups mg ON mgi.group_id = mg.id 
            WHERE mg.name = 'CRYPTO'
        `);
        console.log('Crypto Symbols in DB:', rows.map(r => r.symbol));
        process.exit(0);
    } catch (err) {
        console.error('Error:', err.message);
        process.exit(1);
    }
}

checkCryptoSymbols();
