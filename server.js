const express = require('express');
const { Pool } = require('pg');
const { exec } = require('child_process'); // Import child_process
const app = express();
const PORT = process.env.PORT || 5000;

// PostgreSQL connection setup
const pool = new Pool({
  user: 'postgres', // your PostgreSQL username
  host: 'localhost',
  database: 'finance_tracker',
  password: 'postgres', // replace with your PostgreSQL password
  port: 5432,
});
pool.connect((err) => {
    if (err) {
        console.error('Connection error', err.stack); // Log any connection errors
    } else {
        console.log('Connected to the database'); // Log success message
    }
});
// Define a route
app.get('/', (req, res) => {
  res.send('Welcome to the Personal Finance Tracker API!');
});
// API endpoint to get expenses
app.get('/api/expenses', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM expenses');
        res.json(result.rows); // Send data as JSON
    } catch (err) {
        console.error('Error fetching expenses', err.stack);
        res.status(500).send('Server Error');
    }
});
// Start the server and open the browser
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  exec(`start http://localhost:${PORT}`); // Use 'start' for Windows
});
