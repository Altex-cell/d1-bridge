const express = require('express');
const app = express();
app.use(express.json());

let lastCommand = { cmd: null, value: null, from: null, time: null };

app.post('/command', (req, res) => {
  const { cmd, value, from } = req.body;
  if (!cmd) return res.status(400).json({ error: 'no cmd' });
  lastCommand = { cmd, value: value || null, from: from || null, time: new Date().toISOString() };
  console.log('Команда:', lastCommand);
  res.json({ ok: true, stored: lastCommand });
});

app.get('/command', (req, res) => {
  res.json(lastCommand);
});

// Веб-страница управления
app.get('/', (req, res) => {
  res.send(`
    <html>
    <head><meta charset="utf-8"><title>WebLamp</title></head>
    <body style="font-family:sans-serif;text-align:center;padding:40px">
      <h1>WebLamp Control</h1>
      <button onclick="send('toggle','LAMP_A')" style="font-size:20px;padding:10px 30px;margin:5px">Вкл/Выкл</button>
      <button onclick="send('color','LAMP_A')" style="font-size:20px;padding:10px 30px;margin:5px">Сменить цвет</button>
      <button onclick="send('blink','LAMP_A')" style="font-size:20px;padding:10px 30px;margin:5px">Подмигнуть</button>
      <p id="status"></p>
      <script>
        function send(cmd, from) {
          fetch('/command', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({cmd: cmd, from: from})
          }).then(r => r.json()).then(d => {
            document.getElementById('status').innerText = 'Отправлено: ' + cmd;
          });
        }
      </script>
    </body>
    </html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Listening on port ' + PORT));
