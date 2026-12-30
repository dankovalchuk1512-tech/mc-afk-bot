const mineflayer = require('mineflayer');
const express = require('express');

// --- НАЛАШТУВАННЯ БОТА ---
const BOT_CONFIG = {
  host: 'zevy-smp.aternos.me',
  port: 27252,
  username: 'AFK_Bot_2026',
  version: '1.21.11'
};

// --- ВЕБСЕРВЕР ("БУДИЛЬНИК" ДЛЯ RENDER) ---
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Бот для zevy-smp активний і стрибає!');
});

app.listen(PORT, () => {
  console.log(`Вебсервер запущено на порту ${PORT}`);
});

// --- ЛОГІКА MINECRAFT БОТА ---
let jumpInterval = null;

function createBot() {
  const bot = mineflayer.createBot(BOT_CONFIG);

  bot.on('spawn', () => {
    console.log('Бот успішно зайшов на сервер zevy-smp!');

    if (jumpInterval) clearInterval(jumpInterval);

    // Стрибок кожні 2 секунди (2000 мс)
    jumpInterval = setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => {
        bot.setControlState('jump', false);
      }, 250);
    }, 2000);
  });

  bot.on('end', (reason) => {
    console.log(`Бот відключився (${reason}). Перепідключення через 10 секунд...`);
    if (jumpInterval) clearInterval(jumpInterval);
    setTimeout(createBot, 10000);
  });

  bot.on('kicked', (reason) => {
    console.log('Бота кікнули з сервера:', reason);
  });

  bot.on('error', (err) => {
    console.log('Помилка бота:', err.message);
  });
}

createBot();
