# <div align="center">🔐 AuthSystem — Simple & Clean Authentication Platform</div>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-success?style=flat-square"/>
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express.js-5.1.0-000000?style=flat-square&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white"/>
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square"/>
</p>

<p align="center">
  A minimal, clean and educational authentication system built with <strong>Node.js, Express, Sequelize and MySQL</strong>.  
  Designed for learning backend fundamentals in a real-world project structure.
</p>

---

# ✨ Features

* 🔐 **User Registration**
* 🔑 **Secure Login**
* 🛡 **Password Encryption (bcrypt)**
* 🚦 **Email Uniqueness Validation**
* 🧩 **MVC Folder Structure**
* 📄 **EJS View Engine**
* 🛢 **MySQL Database + Sequelize ORM**
* 🏗 **Clean Architecture for Learning**

---

# 🧭 Project Purpose

Este projeto foi criado para reforçar conceitos essenciais para qualquer desenvolvedor backend:

* Como estruturar rotas, controllers e models
* Como conectar um servidor Node.js a um banco MySQL
* Como salvar senhas de maneira segura
* Como criar páginas dinâmicas com EJS
* Como organizar um projeto seguindo boas práticas

É um projeto simples, mas extremamente valioso para construir uma base sólida.

---

# ⚙️ Installation & Setup

## **1️⃣ Clone the repository**

```bash
git clone https://github.com/Leandro-Bezerra-Santos/AuthSystem.git
cd AuthSystem
```

## **2️⃣ Install dependencies**

```bash
npm install
```

## **3️⃣ Create the database**

Abra seu MySQL e execute:

```sql
CREATE DATABASE authSystem;
```

## **4️⃣ Configure the connection**

Edite o arquivo:

```
/database/connection.js
```

```js
export const connection = new Sequelize('authSystem', 'root', 'SUA_SENHA', {
    host: '127.0.0.1',
    dialect: 'mysql',
    port: 3306
});
```

## **5️⃣ Sync database**

O Sequelize criará a tabela automaticamente devido ao:

```js
Register.sync();
```

## **6️⃣ Start the server**

```bash
npm run dev
```

## **7️⃣ Access in the browser**

```
http://localhost:3333
```

---

# 🔐 Authentication Workflow

### **Registration**

1. User fills name, email, password
2. System checks if email exists
3. Password is encrypted with bcrypt
4. User is saved in DB

### **Login**

1. User enters email + password
2. System checks if user exists
3. bcrypt compares hashed passwords
4. On success → redirects to a protected page

---

# 🧑‍💻 Author

**Leandro Bezerra**
Desenvolvedor Backend & Estudante de Defesa Cibernética
Sempre evoluindo e buscando minha primeira oportunidade profissional.

🔗 *LinkedIn:* [https://www.linkedin.com/in/leandro-de-carvalho/](https://www.linkedin.com/in/leandro-de-carvalho/)
🔗 *GitHub:* [https://github.com/Leandro-Bezerra-Santos/](https://github.com)

---

# ⭐ Contribuição

Sinta-se livre para abrir issues, propor melhorias ou enviar PRs.
Este é um projeto de aprendizado — toda evolução é bem-vinda!

---

# 📄 License

Este projeto está sob a licença **MIT**.

