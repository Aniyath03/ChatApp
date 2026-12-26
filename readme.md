# jQuery
jQuery est une bibliothèque JavaScript libre qui permet d'écrire avec beaucoup moins de code les tâches courantes d'une page web. Elle sert surtout à :
- sélectionner et modifier des éléments de la page (texte, style, contenu) ;

- réagir aux actions de l'utilisateur, comme un clic ou une saisie ;

- créer des animations, par exemple afficher ou masquer un bloc en fondu ;

- échanger des données avec un serveur sans recharger la page (AJAX).

# Socket.io
Socket.IO est une bibliothèque JavaScript qui permet à un navigateur et à un serveur de communiquer en temps réel, dans les deux sens. Avec Socket.IO, la connexion reste ouverte, et le serveur peut envoyer une information de lui-même, sans qu'on recharge la page.

C'est utile pour une messagerie instantanée, des notifications, un tableau de bord actualisé en direct, un jeu à plusieurs ou un document modifié à plusieurs.

Elle comprend deux parties, une côté serveur (souvent avec Node.js) et une côté navigateur, qui échangent des « événements » nommés .

# Express
Express est un framework web minimaliste pour Node.js, qui sert à créer facilement des serveurs, des sites et surtout des API.

Node.js sait déjà gérer des requêtes HTTP, mais il faut alors tout écrire à la main. Express simplifie notamment :

- le routage, c'est-à-dire ce que le serveur fait selon l'adresse et la méthode (GET, POST, etc.) ;

- les middlewares, des fonctions qui traitent la requête au passage (authentification, lecture des données envoyées, journalisation) ;

- la mise à disposition de fichiers statiques (images, CSS) et la génération de pages HTML.

Express s'associe bien à Socket.IO : Express gère les pages et l'API, Socket.IO les échanges en temps réel, sur le même serveur.

# Server.js
Avant de commencer le travail, installer socket.io . Pour le faire, se positionner dans le dossier et taper dans le terminal :
 
    npm install socket.io

nous devons maintenant installer express en tapant la commande :
    
    npm install express