const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let messages = [];

app.get('/messages', (req, res) => {
  res.json(messages);
});

app.post('/messages', (req, res) => {
  const { sender, text } = req.body;
  if (sender && text) {
    const newMessage = { sender, text, timestamp: new Date() };
    messages.push(newMessage);
    res.status(201).json(newMessage);
  } else {
    res.status(400).json({ error: 'Missing sender or text' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
