require('./tracing'); // must be first
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});