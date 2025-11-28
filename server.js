import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Recreate __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Use the PORT environment variable provided by the hosting server, or default to 3000
const PORT = process.env.PORT || 3000;

// Serve static files from the 'dist' directory (Vite's default build output)
const buildPath = path.join(__dirname, 'dist');

app.use(express.static(buildPath));

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});