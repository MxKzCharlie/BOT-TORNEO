const express = require('express');
const app = express();
const { Client } = require('discord.js');
const client = new Client({ intents: 53608447 });
require('dotenv').config();
const token = process.env.TOKEN;
const port = 3000;

app.get('/', (req, res) => {
    res.send('El bot de los macacos está funcionando correctamente!');
});

app.listen(port, () => {
    console.log(`Servidor web escuchando en http://localhost:${port}`);
});

client.once('ready', () => {
    console.log(`Logeado como ${client.user.tag}!`);
});

// ID y listener del canal "#registrate" donde se aplicará el filtro
const channelId = '1437605115115733134';
client.on('messageCreate', msg => {
    if(msg.author.bot) return;

    if (msg.channel.id !== channelId) return;

    if (!msg.content.includes("Username:", 0)) {
        msg.delete();
    }

});

// Enviar mensaje de bienvenida al unirse a un servidor
client.on('guildMemberAdd', member => {
    const user = member.user;
    const menssage = `Hola Macaco! Bienvenido al servidor del 1er Torneo de MACACOS de la historia!, es muy facil registrarse, solo debes ir al canal de 
                     #registrate y seguir esta estrucutura de "Username: TuUsername", debe empezar tal cual como se muestra,
                     porque el registro es automatico, que disfrutes los MACACOS GAMES! 🐒🎮`;
    
    user.send(menssage);
})


client.login(token);  