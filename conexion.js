
const mysql = require("mysql2/promise");
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "ejemplo", // Nombre exacto de tu base de datos
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});
module.exports = pool;