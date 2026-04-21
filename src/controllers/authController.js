import jwt from 'jsonwebtoken';
import { registerUser, loginUser } from '../models/userModel.js';

const register = async (req, res) => {
    const { username, password } = req.body;
    try {
        const newUser = await registerUser(username, password);
        res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

//Authentification d'un utilisateur, retourne un token JWT en cas de succès
const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await loginUser(username, password);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

export { register, login };