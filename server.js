const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const DATA_FILE = './data/events.json';

// GET all events
app.get('/api/events', (req, res) => {
  fs.readFile('./data/events.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Error reading events data' });
    res.json(JSON.parse(data));
  });
});


// POST new event
app.post('/api/events', (req, res) => {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Error reading events data' });

    const events = JSON.parse(data);
    const newEvent = {
      id: Date.now().toString(),
      ...req.body
    };

    events.push(newEvent);

    fs.writeFile(DATA_FILE, JSON.stringify(events, null, 2), (err) => {
      if (err) return res.status(500).json({ error: 'Error saving event' });
      res.status(201).json(newEvent);
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
