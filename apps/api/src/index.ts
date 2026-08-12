import { createServer } from './server.js';

const PORT = process.env.PORT || 4000;
const app = createServer();

app.listen(PORT, () => {
  console.log(`🚀 AutoPost API Server running on port ${PORT}`);
});
