import borrowModel from '../models/borrowModel.js';

//Récupérer les emprunts en cours (emprunts avec returned_at = null), reponse JSON doit être succes, data et message
//Authéntification requise pour cette route
const getAllBorrows = async (req, res) => {
    try {
        const borrows = await borrowModel.getAllBorrows();
        res.json({
            success: true,
            data: borrows,
            message: 'List of current borrows'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Création d'un emprunt avec validation des données et gestion des erreurs spécifiques à PostgreSQL (conflit de clé étrangère pour le livre), reponse JSON doit être succes, data et message
//Authéntification requise pour cette route
const createBorrow = async (req, res) => {
    const { user_name, book_id } = req.body;
    try {
        const errors = {};

        if (!user_name) {
            errors.user_name = ['Le nom d\'utilisateur est requis.'];
        }

        if (!book_id) {
            errors.book_id = ['L\'ID du livre est requis.'];
        }

        if (Object.keys(errors).length > 0) {
            return res.status(422).json({
                success: false,
                message: 'Validation échouée',
                errors
            });
        }
        const newBorrow = await borrowModel.createBorrow(user_name, book_id);
        res.status(201).json({
            success: true,
            data: newBorrow,
            message: 'Borrow created successfully'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Marquer un livre commme retourné, reponse JSON doit être succes, data et message
//Authéntification requise pour cette route
const returnBorrow = async (req, res) => {
    const { id } = req.params;
    try {
        const returnedBorrow = await borrowModel.returnBorrow(id);
        if (!returnedBorrow) {
            return res.status(404).json({ message: 'Borrow not found' });
        }
        res.status(200).json({
            success: true,
            data: returnedBorrow,
            message: 'Borrow returned successfully'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export { getAllBorrows, createBorrow, returnBorrow }; 