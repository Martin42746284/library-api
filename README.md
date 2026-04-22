# README.md

## API Bibliothèque

API REST de gestion de bibliothèque développée avec Express, PostgreSQL et JWT.

---

## Technologies utilisées

* Node.js
* Express
* PostgreSQL
* JWT
* bcrypt
* Swagger UI

---

## Installation du projet

### 1. Cloner le projet

```bash
git clone https://github.com/votre-utilisateur/api-bibliotheque.git
cd api-bibliotheque
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Créer le fichier .env

Créer un fichier `.env` à la racine du projet :

```env
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/librarydb
JWT_SECRET=mysecretkey
```

### 4. Créer la base de données PostgreSQL

```sql
CREATE DATABASE librarydb;
```

### 5. Exécuter le script SQL d'initialisation

```bash
psql -h localhost -U postgres -d librarydb -f database/schema.sql
```

### 6. Exécuter les données de test

```bash
sudo -u postgres psql -d librarydb -f database/seeds.sql
```

### 7. Lancer le serveur en développement

```bash
npm run dev
```

### 8. Lancer le serveur en production

```bash
npm start
```

---

## URL importantes

### API

```txt
http://localhost:5000/api/v1
```

### Documentation Swagger

```txt
http://localhost:5000/api/docs
```

---

## Structure du projet

```txt
src/
├── config/
│   └── db.js
├── controllers/
├── middlewares/
├── models/
├── routes/
├── docs/
├── app.js
└── server.js

database/
├── schema.sql
└── seeds.sql
```
---

## Tests rapides

### Enregistrer un utilisateur

```http
POST /api/v1/auth/register
```

### Se connecter

```http
POST /api/v1/auth/login
```

### Récupérer tous les livres

```http
GET /api/v1/books
```

### Ajouter un livre

```http
POST /api/v1/books
```

---

## Auteur

Projet réalisé par Martin MANAMPISOA.
