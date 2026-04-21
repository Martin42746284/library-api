import bcrypt from 'bcrypt';
import db from '../config/db.js';

const registerUser = async (username, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const res = await db.query('INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *', [username, hashedPassword]);
    return res.rows[0];
}

const loginUser = async (username, password) => {
    const res = await db.query('SELECT * FROM users WHERE username = $1', [username]);
    const user = res.rows[0];
    if (user && await bcrypt.compare(password, user.password)) {
        return user;
    }
    return null;
}

export { registerUser, loginUser };