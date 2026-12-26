# IO Chat

IO Chat est une petite messagerie en temps réel faite avec Node.js, Express et Socket.IO. Quand une personne envoie un message, il s'affiche aussitôt chez toutes les personnes connectées, sans recharger la page.

J'ai réalisé ce projet pour comprendre comment un navigateur et un serveur communiquent en direct. Les explications sont volontairement détaillées pour que même un débutant puisse suivre.

## Ce que fait l'application

- Envoyer un message depuis le navigateur
- Recevoir instantanément les messages des autres
- Afficher dans le terminal les connexions, les déconnexions et les messages

La zone "Online Users" est déjà présente dans la page, mais la liste des utilisateurs n'est pas encore programmée.

## Commentaires
le code contient pleins de commentaires afin que même les débutants puissent le comprendre sans difficultés.

## Les technologies utilisées

### jQuery
jQuery est une bibliothèque JavaScript qui permet d'écrire les tâches courantes avec moins de code : modifier des éléments de la page, réagir à un clic ou à une saisie, créer des animations ou échanger des données avec un serveur (AJAX).

Ici, elle sert à récupérer le message tapé et à l'ajouter dans la zone de discussion.

### Socket.IO
Socket.IO permet au navigateur et au serveur de communiquer en temps réel, dans les deux sens. La connexion reste ouverte, et le serveur peut envoyer une information de lui-même.

Elle a une partie côté serveur et une partie côté navigateur, qui échangent des "événements" nommés. C'est utile pour les messageries, les notifications ou les jeux à plusieurs.

### Express
Express est un framework web minimaliste pour Node.js, qui sert à créer facilement des serveurs, des sites et surtout des API.

Node.js sait déjà gérer des requêtes HTTP, mais il faut alors tout écrire à la main. Express simplifie notamment :

- le routage, c'est-à-dire ce que le serveur fait selon l'adresse et la méthode (GET, POST, etc.) ;

- les middlewares, des fonctions qui traitent la requête au passage (authentification, lecture des données envoyées, journalisation) ;

- la mise à disposition de fichiers statiques (images, CSS) et la génération de pages HTML.

Express s'associe bien à Socket.IO : Express gère les pages et l'API, Socket.IO les échanges en temps réel, sur le même serveur.
### Bootstrap
Bootstrap est utilisé pour la mise en page (les deux colonnes, les cartes et le bouton).

## Structure du projet

```
io-chat/
├── index.html    # la page du chat
├── script.js     # le code côté navigateur
├── style.css     # le style personnalisé
├── server.js     # le serveur
└── README.md
```

## Prérequis

- Node.js (npm est installé avec)
- Un navigateur web
- Une connexion internet, car jQuery et Bootstrap sont chargés depuis un CDN

Pour vérifier que Node.js est bien installé :

```
node -v
npm -v
```

## Installation

Ouvrir un terminal dans le dossier du projet, puis initialiser le projet :

```
npm init -y
```

Installer ensuite Express et Socket.IO :

```
npm install express socket.io
```

## Lancement

Démarrer le serveur :

```
node server.js
```

Si tout va bien, le message `server is listening` apparaît. Il reste à ouvrir cette adresse dans le navigateur :

```
http://localhost:3000/
```

Pour tester le chat, ouvrir l'adresse dans deux onglets et envoyer un message depuis l'un d'eux.

Pour arrêter le serveur : `Ctrl + C`.

## Comment ça marche

1. Le navigateur se connecte au serveur grâce à `io()`.
2. Quand on clique sur "send message", le navigateur émet l'événement `send message`.
3. Le serveur reçoit le texte et le renvoie à tout le monde avec `new message`.
4. Chaque navigateur ajoute le message dans la zone de discussion.

## Problèmes fréquents

- **`Cannot find module 'express'`** : les dépendances ne sont pas installées, lancer `npm install`.
- **`EADDRINUSE`** : le port 3000 est déjà utilisé, souvent parce qu'un serveur tourne encore.
- **La page se recharge à chaque envoi** : vérifier que l'`id` du formulaire est identique dans `index.html` et `script.js`.
- **Une modification du serveur n'est pas prise en compte** : arrêter puis relancer le serveur.

## Améliorations prévues

- Choisir un pseudo
- Afficher la liste des utilisateurs en ligne
- Empêcher l'envoi de messages vides
- Conserver l'historique des messages

## Auteur

Aniyath SOUNON TAMOU