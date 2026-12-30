const mineflayer = require('mineflayer');
const express = require('express');

// --- НАЛАШТУВАННЯ БОТА ---
const BOT_CONFIG = {
  host: 'zevy-smp.aternos.me',
  port: 27252,
  username: 'AFK_Bot_2026',
  version: '1.21.11'
};

const BOT_PASSWORD = 'Qwdewfte';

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
    console.log('Бот зайшов на сервер. Виконую реєстрацію...');

    // Відправляємо /reg Qwdewfte Qwdewfte 3 рази з інтервалом у 2 секунди
    const regTimes = new Array(2000, 4000, 6000);
    regTimes.forEach((delay, index) => {
      setTimeout(() => {
        bot.chat(`/reg ${BOT_PASSWORD} ${BOT_PASSWORD}`);
        console.log(`Спроба реєстрації #${index + 1}: /reg ${BOT_PASSWORD} ${BOT_PASSWORD}`);
      }, delay);
    });

    // На 8-й секунді відправляємо /login (для наступних перезаходів бота)
    setTimeout(() => {
      bot.chat(`/login ${BOT_PASSWORD}`);
      console.log(`Відправлено вхід: /login ${BOT_PASSWORD}`);
    }, 8000);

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
