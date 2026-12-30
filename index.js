const mineflayer = require('mineflayer');
const express = require('express');

// --- НАЛАШТУВАННЯ БОТА ---
const BOT_CONFIG = {
  host: 'твій_сервер.aternos.me', // Впишіть IP або домен сервера
  port: 25565,                     // Впишіть порт сервера
  username: 'AFK_Bot_2026',        // Нікнейм бота
  version: '1.21.11'               // Версія Minecraft
};

// --- ВЕБСЕРВЕР ("БУДИЛЬНИК" ДЛЯ RENDER) ---
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Бот для 1.21.11 активний і стрибає!');
});

app.listen(PORT, () => {
  console.log(`Вебсервер запущено на порту ${PORT}`);
});

// --- ЛОГІКА MINECRAFT БОТА ---
let jumpInterval = null;

function createBot() {
  const bot = mineflayer.createBot(BOT_CONFIG);

  bot.on('spawn', () => {
    console.log('Бот успішно зайшов на сервер 1.21.11!');

    if (jumpInterval) clearInterval(jumpInterval);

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
