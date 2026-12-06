import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import ratelimiter from './middleware/rate_limiter.js';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); // Points directly to 1/backend/src

dotenv.config({
  path: path.join(__dirname, '../.env'), // Always finds 1/backend/.env regardless of where npm start is run
});

const app = express();
const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
  app.use(
    cors({
      origin: 'http://localhost:5173',
    })
  );
}

app.use(express.json());
app.use(ratelimiter);

// 1. API routes MUST come BEFORE the static frontend catch-all
app.use('/api/notes', notesRoutes);

// 2. Serve built React frontend in production AFTER API routes
if (process.env.NODE_ENV === 'production') {
  const frontendDistPath = path.join(__dirname, '../../frontend/dist');
  app.use(express.static(frontendDistPath));

  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

await connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('Server listening at port', PORT);
  });
});

