# IFRI MentorLink

Plateforme web de mentorat académique pour mettre en relation des étudiants mentors et mentorés au sein de l'IFRI.

## Technologies

- **Backend** : Python, Django, PostgreSQL
- **Frontend** : HTML, CSS, JavaScript, Tailwind CSS
- **Container** : Docker, Docker Compose

## Structure du Projet

```
PIL1_2526_60/
├── backend/          # Logique serveur Django
├── docs/             # Documentation du projet
├── README.md
├── ARCHITECTURE.md
├── .gitignore
└── docker-compose.yml
```

## Démarrage Rapide

```bash
cd backend
cp .env.example .env
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Avec Docker :

```bash
docker-compose up -d
```

## Équipe

Projet académique IFRI - Année 2025-2026
