const mineflayer = require('mineflayer');

function createBot() {
    const bot = mineflayer.createBot({
        host: 'zprotonsmp.falixsrv.me',
        port: 30123,
        username: 'ZenBotAFK',
        version: '1.21.1' // Ajuste si ton serveur est dans une autre version
    });

    bot.on('spawn', () => {
        console.log('ZenBotAFK est connecté en jeu !');
        
        // Petite boucle pour le faire sauter toutes les 15 secondes pour l'anti-AFK
        setInterval(() => {
            bot.setControlState('jump', true);
            setTimeout(() => bot.setControlState('jump', false), 500);
        }, 15000);
    });

    bot.on('end', () => {
        console.log('Bot déconnecté, reconnexion dans 10 secondes...');
        setTimeout(createBot, 10000);
    });

    bot.on('error', (err) => console.log('Erreur :', err));
}

createBot();

// Petite astuce pour que l'hébergeur Render reste actif
const http = require('http');
http.createServer((req, res) => res.end("Bot en ligne")).listen(process.env.PORT || 3000);