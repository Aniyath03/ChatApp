// importation ce la bibliothèque express
const express = require("express");
// création d' l'appli express
const app = express();
// création du server HTTP confiant des requete a app
const server = require("http").createServer(app);
// attache socket.io au server
const io = require("socket.io")(server);

const connections = [];
// req est la requete, resp la réponse. 
// dirige vers index.html
app.get("/", function (req, resp) {
    resp.sendFile(__dirname + "/index.html");
});

app.get("/script.js", function (req, resp) {
    resp.sendFile(__dirname + "/script.js");
});

app.get("/style.css", function (req, resp) {
    resp.sendFile(__dirname + "/style.css");
});

io.on("connection", function (socket) {

    // ajoute un client à users[] et affiche le nombre de personnes connectées. 
    // %s représente ce nombre
    connections.push(socket);
    console.log("connected : %s socket connected", connections.length);

    // quand un client est déconnecté, on le retire et le nombre est actualisé.
    socket.on("disconnect", function () {
        connections.splice(connections.indexOf(socket), 1);
        console.log("Disconnected : %s socket connected", connections.length);
    });
    
    // Quand ce client clique sur send message, le serveur affiche le texte, puis émet new message à tous les clients, l'expéditeur compris
    socket.on("send message", function (data) {
        console.log(data);
        io.emit("new message", { msg: data });
    });
});
// le port utilisé est  localhost:3000
server.listen(3000, function () {
    console.log("server is listening");
});