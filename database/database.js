import { Sequelize } from 'sequelize';

export const connection = new Sequelize('authSystem', 'root', 'SUA_SENHA', {
    host: '127.0.0.1',
    dialect: 'mysql',
    port: 3306
});