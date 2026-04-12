import mysql from "mysql2/promise";
import dotenv from "dotenv"; 

dotenv.config(); 

const pool = mysql.createPool({
    host: process.env.HOST, 
    user: process.env.USER, 
    password: process.env.PASSWORD, 
    database: process.env.DATABASE,
    port: process.env.DATABASE_PORT,
    waitForConnections: true, 
    connectionLimit: 10, 
    queueLimit: 0
}); 

export async function initialize() {
    const sql = `CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        firstname VARCHAR(50) NOT NULL,
        lastname VARCHAR(50) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )`;
    try {
        await pool.query(sql); 
        console.log("Database successfully initialized");
    } catch (error) {
        console.error("Database error", error);
    }
}

export default pool; 