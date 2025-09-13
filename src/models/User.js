const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require('../config/db.js'); 

const User = sequelize.define('User', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    first_name: {
        type: Sequelize.STRING,
        allowNull: false
    }
});

module.exports = User;