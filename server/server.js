const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;
const pool = require('./db');

app.use(cors());

app.get('/api/test', (req, res) => {
    res.json({ message: 'MVNU Community API is running' });
});

app.get('/api/db-test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'Database connection successful',
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

