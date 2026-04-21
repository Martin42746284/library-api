import db from '../config/db.js';

//Lister les emprunts en cours
const getAllBorrows = async () => {
    const res = await db.query('SELECT * FROM borrows');
    return res.rows;
}

//Enregistrer un nouvel emprunt (le borrow est créé avec returned_at = null, et la date d'emprunt est définie à la date actuelle)
const createBorrow = async (user_name, book_id, borrowed_at, returned_at) => {
    const res = await db.query(
        'INSERT INTO borrows (user_name, book_id, borrowed_at, returned_at) VALUES ($1, $2, CURRENT_TIMESTAMP, NULL) RETURNING *',
        [user_name, book_id]
    );
    return res.rows[0];
}

//Marquer un livre commme retourné
const returnBorrow = async (id) => {
    const res = await db.query(
        `
        UPDATE borrows
        SET returned_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );

    return res.rows[0];
};

export default {
    getAllBorrows,
    createBorrow,
    returnBorrow
}; 