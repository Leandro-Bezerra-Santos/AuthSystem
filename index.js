import express from 'express';
import { connection } from './database/database.js';
import bodyParser from 'body-parser';
import { registerModel  } from './database/Register.js';

import bcrypt from 'bcrypt';

const app = express();

connection.authenticate()
.then(() =>{
    console.log('Conexão feita com o BANCO DE DADOS ')
})
.catch((err) => {
    console.log(err)
})

// Sets EJS as the template engine used to render dynamic views
app.set('view enginer', 'ejs');
app.set('views', './views');
// Serves static files (CSS, images, JS) from the "public" directory
app.use(express.static('public'));
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());


app.get('/', (req, res) => {
    res.render('register.ejs')
}) 

app.post('/register-user', async  (req, res) =>{
    const {nameUser, emails, password } = req.body;

    // 1. Criptografar a senha
    const hash = await  bcrypt.hash(password, 10);

    if(!nameUser || !emails || !password){
        console.log('Todos os campos são obrigatórios')
    }else{
         registerModel.create({
            name: nameUser,
            email: emails,
            password: hash
        })
        console.log("Usuário cadastrado com sucesso!");
        return res.redirect('/login');
    }
})

app.get('/login', (req,res) => {
    res.render('login.ejs')
})

app.post('/login-user', async (req, res) => {
    const { email, password} = req.body;

    if(!email || !password){
        console.log("Campos obrigatórios não preenchidos");
        return res.send("Preencha todos os campos.");
    }

    const user = await registerModel.findOne({ where: { email: email }})  

    if(!user){
        console.log('email não encontrado')
        return res.redirect('/')
    }

    //comparar senha do usuário com a hash
    const correctPassword = await bcrypt.compare(password, user.password);

    if(!correctPassword){
        console.log('Senha Incorreta')
        return res.send("Email ou senha inválidos")
    }

    // 4. Login autorizado
    console.log("Login realizado com sucesso!");
    return res.redirect("/dashboard");
})

app.get('/dashboard', (req,res) =>{
    res.render('dashboard.ejs')
})

app.listen(3333, console.log('Server running ✅'));