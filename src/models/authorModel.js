import db from '../config/db.js';

//Lister tous les auteurs
const getAllAuthors = async () => {
    const res = await db.query('SELECT * FROM authors');
    return res.rows;
}

//Créer un nouvel auteur
const createAuthor = async (first_name, last_name, nationality) => {
    const res = await db.query('INSERT INTO authors (first_name, last_name, nationality) VALUES ($1, $2, $3) RETURNING *', [first_name, last_name, nationality]);
    return res.rows[0];
}

//Details d'un auteur + ses livres
const getAuthorDetails = async (id) => {
    const res = await db.query(`
        SELECT a.*, json_agg(json_build_object('id', b.id, 'title', b.title, 'isbn', b.isbn, 'year', b.year, 'available', b.available)) AS books
        FROM authors a
        LEFT JOIN books b ON a.id = b.author_id
        WHERE a.id = $1
        GROUP BY a.id
    `, [id]);
    return res.rows[0];
}

//Mettre à jour un auteur
const updateAuthor = async (id, first_name, last_name, nationality) => {
    const res = await db.query('UPDATE authors SET first_name = $1, last_name = $2, nationality = $3 WHERE id = $4 RETURNING *', [first_name, last_name, nationality, id]);
    return res.rows[0];
}

//Supprimer un auteur
const deleteAuthor = async (id) => {
    await db.query('DELETE FROM authors WHERE id = $1', [id]);
}

export default {
    getAllAuthors,
    createAuthor,
    getAuthorDetails,
    updateAuthor,
    deleteAuthor
};