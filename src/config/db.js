const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
});

async function initializeDatabase() {
    try {
        await sequelize.authenticate();
        console.log('Database connection successful');
        
        await sequelize.sync({ force: false });
        console.log('Database synchronized');
    } catch (error) {
        console.error('Database initialization failed:', error);
        process.exit(1);
    }
}

initializeDatabase();

module.exports = sequelize;