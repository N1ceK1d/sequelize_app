const sequelize = require("../config/db.js");
const User = require("../models/User.js");

class UsersController {
    async findOne(req, res) {
        try {
            const user_id = req.params.id || req.body.id;
            
            const foundUser = await User.findOne({ where: { id: user_id } });
            
            if (!foundUser) {
                return res.status(404).json({ message: 'User not found' });
            }
            
            res.json(foundUser);
            
        } catch (error) {
            console.error('Error finding user:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    async findAll(req, res) {
        try {
            const foundUser = await User.findAll({ raw:true });
            
            if (!foundUser) {
                return res.status(404).json({ message: 'User not found' });
            }
            
            res.json(foundUser);
            
        } catch (error) {
            console.error('Error finding user:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    async createUser(req, res) {
        try {
            const { first_name } = req.body;
            console.log('Request body:', req.body);

            if (!first_name) {
                return res.status(400).json({ message: 'First name is required' });
            }

            const newUser = await User.create({
                first_name: first_name
            });

            res.status(201).json(newUser);

        } catch (error) {
            console.error('Error creating user:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    // Удаление пользователя
    async removeUser(req, res) {
        try {
            const { id } = req.body;
            
            if (!id) {
                return res.status(400).json({ message: 'User ID is required' });
            }

            const deleted = await User.destroy({
                where: { id }
            });

            if (deleted === 0) {
                return res.status(404).json({ message: 'User not found' });
            }

            res.status(200).json({ message: 'User deleted successfully' });
                
        } catch (error) {
            console.error('Error deleting user:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    // Обновление пользователя
    async updateUser(req, res) {
        try {
            const { id, first_name } = req.body;
            
            if (!id) {
                return res.status(400).json({ message: 'User ID is required' });
            }

            if (!first_name) {
                return res.status(400).json({ message: 'First name is required' });
            }

            const [updated] = await User.update(
                { first_name },
                { where: { id } }
            );

            if (updated === 0) {
                return res.status(404).json({ message: 'User not found' });
            }

            const updatedUser = await User.findByPk(id);
            res.status(200).json(updatedUser);
                
        } catch (error) {
            console.error('Error updating user:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}



module.exports = new UsersController();