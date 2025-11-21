import { Sequelize } from "sequelize";
import { connection } from "./database.js";

const Register  = connection.define('register', {
    name:{
        type: Sequelize.STRING,
        allowNull: false //does not leave the value null/empty
    },
    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: {
            msg: 'O Email já está sendo utilizado'
        },
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false
    }
})

Register.sync({force: false}).then(() => console.log('Table is Created'))

export const registerModel = Register ;