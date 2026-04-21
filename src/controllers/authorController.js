import authorModel from '../models/authorModel.js';

//Récupérer la liste de tous les auteurs
//Aucun authentification requise pour cette route
const getAllAuthors = async (req, res) => {
    try {
        const authors = await authorModel.getAllAuthors();
        res.status(200).json({
            success: true,
            data: authors,
            message: 'The list of authors'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Création d'un auteur avec validation des données et gestion des erreurs spécifiques à PostgreSQL (conflit de nom et nationalité), reponse JSON doit être succes, data et message
//Authéntification requise pour cette route
const createAuthor = async (req, res) => {
    const { first_name, last_name, nationality } = req.body;
    try {
        const errors = {};

        if (!first_name) {
            errors.first_name = ['Le prénom est requis.'];
        }

        if (!last_name) {
            errors.last_name = ['Le nom de famille est requis.'];
        }

        if (!nationality) {
            errors.nationality = ['La nationalité est requise.'];
        }

        if (Object.keys(errors).length > 0) {
            return res.status(422).json({
                success: false,
                message: 'Validation échouée',
                errors
            });
        }
        const newAuthor = await authorModel.createAuthor(first_name, last_name, nationality);
        res.status(201).json({
            success: true,  
            data: newAuthor,
                message: 'Author created successfully'
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Détails d'un auteur avec la liste de ses livres, reponse JSON doit être succes, data et message
//Aucun authentification requise pour cette route
const getAuthorDetails = async (req, res) => {
    const { id } = req.params;
    try {
        const authorDetails = await authorModel.getAuthorDetails(id);
        if (!authorDetails) {
            return res.status(404).json({ message: 'Author not found' });
        }
        res.json({
            success: true,
            data: authorDetails,
            message: 'Author details retrieved successfully'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Mise à jour d'un auteur avec validation des données et gestion des erreurs spécifiques à PostgreSQL (conflit de nom et nationalité), reponse JSON doit être succes, data et message
//Authéntification requise pour cette route
const updateAuthor = async (req, res) => {
    const { id } = req.params;
    const { first_name, last_name, nationality } = req.body;
    try {
        const errors = {};

        if (!first_name) {
            errors.first_name = ['Le prénom est requis.'];
        }

        if (!last_name) {
            errors.last_name = ['Le nom de famille est requis.'];
        }

        if (!nationality) {
            errors.nationality = ['La nationalité est requise.'];
        }

        if (Object.keys(errors).length > 0) {
            return res.status(422).json({
                success: false,
                message: 'Validation échouée',
                errors
            });
        }

        const updatedAuthor = await authorModel.updateAuthor(id, first_name, last_name, nationality);
        if (!updatedAuthor) {
            return res.status(404).json({ message: 'Author not found' });
        }
        res.status(200).json({
            success: true,
            data: updatedAuthor,
            message: 'Author updated successfully'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Supprimer un autheur
//Authéntification requise pour cette route
const deleteAuthor = async (req, res) => {
    const { id } = req.params;
    try {
        await authorModel.deleteAuthor(id);
        res.status(200).json({
            success: true,
            message: 'Author deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export { getAllAuthors, createAuthor, getAuthorDetails, updateAuthor, deleteAuthor };     