import express from 'express';
import { getDatabase } from '../config/database.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// GET all news (ordered by date desc)
router.get('/', async (req, res) => {
  try {
    const db = getDatabase();
    const news = await db.all(
      'SELECT * FROM news ORDER BY date DESC, created_at DESC LIMIT 20'
    );
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single news
router.get('/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const newsItem = await db.get('SELECT * FROM news WHERE id = ?', req.params.id);

    if (!newsItem) {
      return res.status(404).json({ error: 'Notícia não encontrada' });
    }

    res.json(newsItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE news (admin only)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, date, image_url, content } = req.body;
    const db = getDatabase();

    const result = await db.run(
      'INSERT INTO news (title, date, image_url, content) VALUES (?, ?, ?, ?)',
      [title, date, image_url, content]
    );

    const newsItem = await db.get('SELECT * FROM news WHERE id = ?', result.lastID);
    res.status(201).json(newsItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// UPDATE news (admin only)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { title, date, image_url, content } = req.body;
    const db = getDatabase();

    await db.run(
      'UPDATE news SET title = ?, date = ?, image_url = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [title, date, image_url, content, req.params.id]
    );

    const newsItem = await db.get('SELECT * FROM news WHERE id = ?', req.params.id);
    res.json(newsItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE news (admin only)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const db = getDatabase();
    await db.run('DELETE FROM news WHERE id = ?', req.params.id);
    res.json({ message: 'Notícia deletada' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
