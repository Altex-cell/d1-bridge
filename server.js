const express = require('express');
const app = express();
app.use(express.json());

let lastCommand = { cmd: null, value: null, from: null, time: null };
let lampStates = { LAMP_A: null, LAMP_B: null };

app.post('/command', (req, res) => {
  const { cmd, value, from } = req.body;
  if (!cmd) return res.status(400).json({ error: 'no cmd' });
  lastCommand = { cmd, value: value ?? null, from: from || null, time: new Date().toISOString() };
  console.log('Команда:', lastCommand);
  res.json({ ok: true, stored: lastCommand });
});

app.get('/command', (req, res) => {
  res.json(lastCommand);
});

app.post('/sync', (req, res) => {
  const { lamp, on, hue, from } = req.body;
  if (!lamp) return res.status(400).json({ error: 'no lamp' });
  lampStates[lamp] = { on, hue, from, time: new Date().toISOString() };
  res.json({ ok: true, states: lampStates });
});

app.get('/sync', (req, res) => {
  res.json(lampStates);
});

app.get('/', (req, res) => {
  res.send(`
    <html>
    <head><meta charset="utf-8"><title>WebLamp</title></head>
    <body style="font-family:sans-serif;text-align:center;padding:40px">
      <h1>WebLamp Control</h1>
      <h3>Управление лампой B (команда от A)</h3>
      <button onclick="send('toggle','LAMP_A')">Вкл/Выкл</button>
      <button onclick="send('color','LAMP_A')">Сменить цвет</button>
      <button onclick="send('blink','LAMP_A')">Подмигнуть</button>
      <br><br>
      Яркость: <input type="range" min="0" max="255" value="128" oninput="send('brightness','LAMP_A',this.value)">
      <h3>Управление лампой A (команда от B)</h3>
      <button onclick="send('toggle','LAMP_B')">Вкл/Выкл</button>
      <button onclick="send('color','LAMP_B')">Сменить цвет</button>
      <button onclick="send('blink','LAMP_B')">Подмигнуть</button>
      <br><br>
      Яркость: <input type="range" min="0" max="255" value="128" oninput="send('brightness','LAMP_B',this.value)">
      <p id="status"></p>
      <script>
        function send(cmd, from, value) {
          const body = {cmd: cmd, from: from};
          if (value !== undefined) body.value = parseInt(value);
          fetch('/command', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(body)
          }).then(r => r.json()).then(d => {
            document.getElementById('status').innerText = 'Отправлено: ' + cmd + (value ? ' = ' + value : '');
          });
        }
      </script>
    </body>
    </html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Listening on port ' + PORT));
