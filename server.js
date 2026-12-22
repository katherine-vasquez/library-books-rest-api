const { existsSync } = require('node:fs');
const { loadEnvFile } = require('node:process');
const express = require('express');
const booksRouter = require('./routes/books');

// In production, the hosting platform sets the variables, so there is no .env file.
if (process.env.NODE_ENV !== 'production' && existsSync('.env')) {
  loadEnvFile('.env');
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    message: 'Books API',
    endpoints: {
      books: '/api/books'
    }
  });
});

app.use('/api/books', booksRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
