import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, Classroom API!');
});

app.listen(port, () => console.log(`Listening on port http://localhost:${port}!`));