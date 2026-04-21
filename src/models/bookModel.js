import db from '../config/db.js';

//Lister tous les livres (filre : available)
const getAllBooks = async (available) => {
    let query = 'SELECT * FROM books';
    const params = [];
    if (available !== undefined) {
        query += ' WHERE available = $1';
        params.push(available);
    }
    const res = await db.query(query, params);
    return res.rows;
}

//Ajouter un livre
const createBook = async (title, isbn, year, available, author_id) => {
    const res = await db.query('INSERT INTO books (title, isbn, year, available, author_id) VALUES ($1, $2, $3, $4, $5) RETURNING *', [title, isbn, year, available, author_id]);
    return res.rows[0];
}

//Details d'un livre + son auteur
const getBookDetails = async (id) => {
    const res = await db.query(`
        SELECT b.*, json_build_object('id', a.id, 'first_name', a.first_name, 'last_name', a.last_name, 'nationality', a.nationality) AS author
        FROM books b
        LEFT JOIN authors a ON b.author_id = a.id
        WHERE b.id = $1
    `, [id]);
    return res.rows[0];
}

//Mettre à jour un livre
const updateBook = async (id, title, isbn, year, available, author_id) => {
    const res = await db.query('UPDATE books SET title = $1, isbn = $2, year = $3, available = $4, author_id = $5 WHERE id = $6 RETURNING *', [title, isbn, year, available, author_id, id]);
    return res.rows[0];
}

//Supprimer un livre
const deleteBook = async (id) => {
    await db.query('DELETE FROM books WHERE id = $1', [id]);
}

export default {
    getAllBooks,
    getBookDetails,
    createBook,
    updateBook,
    deleteBook
};