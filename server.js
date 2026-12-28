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
      <h3>Управление лампой A (команда от B)</h3>
      <button onclick="send('toggle','LAMP_B')">Вкл/Выкл</button>
      <button onclick="send('color','LAMP_B')">Сменить цвет</button>
      <button onclick="send('blink','LAMP_B')">Подмигнуть</button>
      <p id="status"></p>
      <script>
        function send(cmd, from) {
          fetch('/command', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({cmd: cmd, from: from})
          }).then(r => r.json()).then(d => {
            document.getElementById('status').innerText = 'Отправлено: ' + cmd + ' от ' + from;
          });
        }
      </script>
    </body>
    </html>
  `);
});
