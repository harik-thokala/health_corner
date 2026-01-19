// 📚 CONCEPT: Models
// Models are like standardized forms/templates for data
// They define the structure of data in database

const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    static async create(userData) {
        const { email, password, role, full_name, phone } = userData;
        const [result] = await pool.execute(
            'INSERT INTO users (email, password, role, full_name, phone) VALUES (?, ?, ?, ?, ?)',
            [email, password, role, full_name, phone]
        );
        return result.insertId;
    }

    static async findByEmail(email) {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    }

    static async findById(id) {
        const [rows] = await pool.execute(
            'SELECT id, email, role, full_name, phone, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async getUsersByRole(role) {
        const [rows] = await pool.execute(
            'SELECT id, email, role, full_name, phone, created_at FROM users WHERE role = ?',
            [role]
        );
        return rows;
    }

    static async update(id, userData) {
        const fields = [];
        const values = [];
        
        for (const [key, value] of Object.entries(userData)) {
            if (value !== undefined) {
                fields.push(`${key} = ?`);
                values.push(value);
            }
        }
        
        if (fields.length === 0) return 0;
        
        values.push(id);
        const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
        const [result] = await pool.execute(query, values);
        return result.affectedRows;
    }
}

module.exports = User;