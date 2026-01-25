const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

/* CREATE */
app.post('/todos', async (req, res) => {
  const { title } = req.body;
  const result = await pool.query(
    'INSERT INTO todos(title) VALUES($1) RETURNING *',
    [title]
  );
  res.status(201).json(result.rows[0]);
});

/* READ ALL */
app.get('/todos', async (req, res) => {
  const result = await pool.query('SELECT * FROM todos ORDER BY id DESC');
  res.json(result.rows);
});

/* READ ONE */
app.get('/todos/:id', async (req, res) => {
  const result = await pool.query(
    'SELECT * FROM todos WHERE id=$1',
    [req.params.id]
  );
  res.json(result.rows[0]);
});

/* UPDATE */
app.put('/todos/:id', async (req, res) => {
  const { title, completed } = req.body;
  const result = await pool.query(
    `UPDATE todos
     SET title = COALESCE($1, title),
         completed = COALESCE($2, completed)
     WHERE id=$3 RETURNING *`,
    [title, completed, req.params.id]
  );
  res.json(result.rows[0]);
});

/* DELETE */
app.delete('/todos/:id', async (req, res) => {
  await pool.query('DELETE FROM todos WHERE id=$1', [req.params.id]);
  res.json({ message: 'Todo deleted' });
});

app.listen(4000, () => {
  console.log('Backend running on port 4000');
});

