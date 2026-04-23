import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome, Rider! Henshin!');
});

app.get('/riders', (req, res) => {
  const kamenRiders = [
    { id: 1, name: 'Kamen Rider Ichigo', catchphrase: 'Rider Kick!' },
    { id: 2, name: 'Kamen Rider Nigo', catchphrase: 'Rider Punch!' },
    { id: 3, name: 'Kamen Rider V3', catchphrase: 'V3 Punch! V3 Kick!' },
    { id: 4, name: 'Kamen Rider Black', catchphrase: 'Wake Up The Hero!' }
  ];
  res.json(kamenRiders);
});

app.get('/henshin/:riderName', (req, res) => {
  const riderName = req.params.riderName;
  res.send(`Henshin! ${riderName} is ready to fight!`);
});

app.listen(port, () => {
  console.log(`Kamen Rider API listening at http://localhost:${port}`);
});