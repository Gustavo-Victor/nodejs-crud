import db from "../infra/connection.js"; 

class UserModel {
    async selectAll() {
        const sql = "SELECT id, firstname, lastname, email, created_at, updated_at FROM users"; 
        return await db.query(sql); 
    }

    async selectById(id) {
        const sql = `SELECT id, firstname, lastname, email, created_at, updated_at FROM users WHERE id = ${id}`; 
        return await db.query(sql); 
    }

    async selectByEmail(email) {
        const sql = `SELECT * FROM users WHERE email = '${email}'`;
        return await db.query(sql);
    }

    async selectPasswordById(id) {
        const sql = `SELECT password FROM users WHERE id = ${id}`;
        return await db.query(sql);
    }

    async insert(userData) {
        const { firstname, lastname, email, password } = userData;        
        const sql = `INSERT INTO users (firstname, lastname, email, password) 
        VALUES ('${firstname}', '${lastname}', '${email}', '${password}');`;
        return await db.query(sql); 
    }

    async update(id, userData) {
        const { firstname, lastname } = userData;
        const sql = `UPDATE users SET 
        firstname = '${firstname}', 
        lastname = '${lastname}' 
        WHERE id = "${id}";`;
        return await db.query(sql);
    }

    async updatePassword(id, password) { 
        const sql = `UPDATE users SET password = '${password}' WHERE id = "${id}";`;
        return await db.query(sql); 
    }

    async delete(id) {
        const sql = `DELETE FROM users WHERE id = "${id}";`; 
        return await db.query(sql); 
    }
}

export default new UserModel();