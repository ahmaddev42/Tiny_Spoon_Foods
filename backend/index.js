// Backend server entry point
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('<h1>This is backend</h1>');
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
