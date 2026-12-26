// $ au début est une simple convention pour signaler qu'une variable contient un objet jQuery
$(function () {
    // io() ouvre la connexion avec le serveur
    const socket = io();
    // Sélectionne l'élément dont l'id est messageForm
    const $messageForm = $('#messageForm');
    const $message = $('#message');
    const $chat = $('#chat');

    $messageForm.on('submit', function (e) {
        e.preventDefault();
        // emit envoie un événement au serveur
        socket.emit('send message', $message.val());
        $message.val('');
        console.log('submitted');
    });
    // Quand le serveur envoie new message, la fonction s'exécute.
    socket.on('new message', function (data) {
        // le message écrit est placé comme du texte simple. Il est ajouté à la fin de la discussion.
        $chat.append($('<div class="card card-body mb-2"></div>').text(data.msg));
    });
});