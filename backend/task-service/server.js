require('./tracing'); // must be first
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Task Service running on port ${PORT}`);
});