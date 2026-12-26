const express = require('express');
const app = express();
app.use(express.json());

// Здесь хранится последняя команда
let lastCommand = { cmd: null, time: null };

// Плата A отправляет команду сюда
app.post('/command', (req, res) => {
  const { cmd } = req.body;
  if (!cmd) {
    return res.status(400).json({ error: 'no cmd field' });
  }
  lastCommand = { cmd, time: new Date().toISOString() };
  console.log('Получена команда:', lastCommand);
  res.json({ ok: true, stored: lastCommand });
});

// Плата B запрашивает команду отсюда
app.get('/command', (req, res) => {
  res.json(lastCommand);
});

// Простая проверка, что сервис жив
app.get('/', (req, res) => {
  res.send('D1 bridge is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Listening on port ' + PORT));
