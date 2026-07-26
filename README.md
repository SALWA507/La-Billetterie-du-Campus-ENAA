# 🎓 La Billetterie du Campus ENAA

Application web développée avec Laravel permettant la gestion des événements du BDE et la réservation de billets par les étudiants.

---

# Fonctionnalités

## Administrateur

- Authentification
- Tableau de bord administrateur
- Créer un événement
- Modifier un événement
- Supprimer un événement
- Voir le nombre de réservations
- Voir les places restantes

## Étudiant

- Connexion
- Consulter les événements
- Réserver une place
- Consulter mes billets
- Annuler une réservation
# Diagrammes

## Diagramme de cas d'utilisation (Use Case)

![Use Case](BDE-Events/images/usecase.png)
---

## Diagramme de classes

![Diagramme de classes](BDE-Events/images/diagramm-classe.png)

---
# 🗂️ ERD (Entity Relationship Diagram)

![ERD](BDE-Events/images/erd.png)
---

# Technologies utilisées

- Laravel
- PHP
- MySQL
- Blade
- Tailwind CSS
- Git / GitHub

---

# Installation

## 1. Cloner le projet

```bash
git clone https://github.com/SALWA507/La-Billetterie-du-Campus-ENAA.git
```

## 2. Installer les dépendances

```bash
composer install
```

## 3. Copier le fichier .env

```bash
cp .env.example .env
```

## 4. Générer la clé

```bash
php artisan key:generate
```

## 5. Configurer la base de données

Modifier le fichier `.env` :

```
DB_DATABASE=nom_de_la_base
DB_USERNAME=root
DB_PASSWORD=
```

## 6. Lancer les migrations

```bash
php artisan migrate
```

## 7. Démarrer le serveur

```bash
php artisan serve
```

---

# Structure du projet

```
app/
routes/
resources/
database/
public/
```
 
---
# Auteur

**Salwa Amzane**

Développeuse Web PHP

Projet réalisé dans le cadre de la formation ENAA / Simplon.

