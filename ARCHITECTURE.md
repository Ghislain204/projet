# Architecture IFRI MentorLink

## Structure des Dossiers

```
backend/
├── mentorlink/          # Configuration Django (settings, urls, wsgi)
├── accounts/            # Authentification & utilisateurs
├── matching/            # Algorithme de matching mentor/mentoré
├── messaging/           # Système de messagerie
├── tests/               # Tests unitaires et d'intégration
├── media/               # Fichiers uploadés
├── templates/           # Templates HTML
│   ├── auth/            # Connexion, inscription
│   └── app/             # Dashboard, profil, etc.
├── static/              # CSS, JS, images
├── requirements.txt
├── .env.example
└── manage.py

docs/
├── cahier_analyse/      # Analyse des besoins
├── diagrammes/          # Diagrammes UML
├── manuel_utilisateur/  # Guide utilisateur
└── rapport/             # Rapport technique
```

## Applications Django

- `accounts` : CustomUser, Filiere, Niveau, auth JWT
- `matching` : TimeSlot, Matiere, UserSkills, Mentorat, Matches
- `messaging` : Conversation, Message

## Entités Principales

- Utilisateurs, Filières, Niveaux, Matières
- Compétences, Disponibilités
- Offres/Demandes de mentorat, Matches
- Conversations, Messages
