const mysql = require('mysql2');

const pool = mysql.createPool({
    // 1. Coloque aqui o IP do outro computador (Ex: '192.168.1.15')
    host: '172.16.78.53', 
    user: 'joaquim',           
    password: 'admin', 
    database: 'helpclinica',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

// Teste de conexão
async function testarConexao() {
    try {
        await promisePool.query('SELECT 1');
        console.log("✅ Sucesso! Conectado ao MySQL do outro PC.");
    } catch (err) {
        console.error("❌ Erro de conexão remota:", err.message);
    }
}

testarConexao();

module.exports = promisePool;