import bookModel from '../models/bookModel.js';

//Récupérer la liste de tous les livres, avec possibilité de filtrer par disponibilité (available=true ou available=false), reponse JSON doit être succes, data et message
//Aucun authentification requise pour cette route
const getAllBooks = async (req, res) => {
    try {
        const { available } = req.query;

        let filterValue;

        if (available !== undefined) {
            filterValue = available === 'true';
        }

        const books = await bookModel.getAllBooks(filterValue);

        let message = 'The list of books';

        if (filterValue === true) {
            message = 'The list of available books';
        } else if (filterValue === false) {
            message = 'The list of unavailable books';
        }

        res.status(200).json({
            success: true,
            data: books,
            message
        }
            
        )
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//Création d'un livre avec validation des données et gestion des erreurs spécifiques à PostgreSQL (conflit d'ISBN et clé étrangère pour l'auteur)
//Authéntification requise pour cette route
const createBook = async (req, res) => {
    const { title, isbn, year, available, author_id } = req.body;

    try {
        const errors = {};

        if (!title) {
            errors.title = ['Le titre est requis.'];
        }

        if (!isbn) {
            errors.isbn = ["L'ISBN est requis."];
        }

        if (!year) {
            errors.year = ["L'année est requise."];
        }

        if (!author_id) {
            errors.author_id = ["L'identifiant de l'auteur est requis."];
        }

        if (title && typeof title !== 'string') {
            errors.title = ['Le titre doit être une chaîne de caractères.'];
        }

        if (isbn && typeof isbn !== 'string') {
            errors.isbn = ["L'ISBN doit être une chaîne de caractères."];
        }

        if (year && isNaN(year)) {
            errors.year = ["L'année doit être un nombre."];
        }

        if (author_id && isNaN(author_id)) {
            errors.author_id = ["L'identifiant de l'auteur doit être un nombre."];
        }

        if (available !== undefined && typeof available !== 'boolean') {
            errors.available = ['Le champ available doit être true ou false.'];
        }

        if (Object.keys(errors).length > 0) {
            return res.status(422).json({
                success: false,
                message: 'Validation échouée',
                errors
            });
        }

        const newBook = await bookModel.createBook(
            title,
            isbn,
            year,
            available ?? true,
            author_id
        );

        res.status(201).json({
            success: true,
            data: newBook,
            message: 'Livre créé avec succès'
        });
    } catch (error) {
        if (error.code === '23505') {
            return res.status(422).json({
                success: false,
                message: 'Validation échouée',
                errors: {
                    isbn: ["Cet ISBN existe déjà."]
                }
            });
        }

        if (error.code === '23503') {
            return res.status(422).json({
                success: false,
                message: 'Validation échouée',
                errors: {
                    author_id: ["L'auteur sélectionné n'existe pas."]
                }
            });
        }

        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

//Détails d'un livre avec les informations de son auteur, reponse JSON doit être succes, data et message
//Aucun authentification requise pour cette route
const getBookDetails = async (req, res) => {
    const { id } = req.params;
    try {
        const bookDetails = await bookModel.getBookDetails(id);
        if (!bookDetails) {
            return res.status(404).json({ message: 'Book not found' });
        }

        let message = `Details of the book with ID = ${id}`;

        if (bookDetails.available) {
            message += ' (available)';
        } else {
            message += ' (unavailable)';
        }

        res.status(200).json({
            success: true,
            data: bookDetails,
            message
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Mettre à jour un livre avec validation des données et gestion des erreurs spécifiques à PostgreSQL (conflit d'ISBN et clé étrangère pour l'auteur), reponse JSON doit être succes, data et message
//Authéntification requise pour cette route
const updateBook = async (req, res) => {
    const { id } = req.params;
    const { title, isbn, year, available, author_id } = req.body;
    try {
        const updatedBook = await bookModel.updateBook(id, title, isbn, year, available, author_id);
        if (!updatedBook) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.status(200).json({
            success: true,
            data: updatedBook,
            message: `Book with ID = ${id} updated successfully`
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Sipprimer un livre
//Authéntification requise pour cette route
const deleteBook = async (req, res) => {
    const { id } = req.params;
    try {
        await bookModel.deleteBook(id);
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export { getAllBooks, getBookDetails, createBook, updateBook, deleteBook };