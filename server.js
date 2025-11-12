const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 8080;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Serve static files from 'public'
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for contact form
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  const entry = {
    time: new Date().toISOString(),
    name: name || '',
    email: email || '',
    message: message || ''
  };
  // Append to messages.txt (simple persistence)
  fs.appendFile('messages.txt', JSON.stringify(entry) + '\n', (err) => {
    if (err) {
      console.error('Failed to save message', err);
      return res.status(500).json({ status: 'error', message: 'Failed to save message' });
    }
    console.log('Saved message:', entry);
    res.json({ status: 'ok', message: 'Thanks! Your message has been received.' });
  });
});

// Fallback to index for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Portfolio server listening on port ${PORT}`);
});
