import express from 'express';
import { getDatabase } from '../config/database.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// GET page by slug
router.get('/:slug', async (req, res) => {
  try {
    const db = getDatabase();
    const page = await db.get('SELECT * FROM pages WHERE slug = ?', req.params.slug);

    if (!page) {
      return res.status(404).json({ error: 'Página não encontrada' });
    }

    res.json(page);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE or CREATE page (admin only)
router.put('/:slug', verifyToken, async (req, res) => {
  try {
    const { title, content } = req.body;
    const db = getDatabase();

    const existing = await db.get('SELECT * FROM pages WHERE slug = ?', req.params.slug);

    if (existing) {
      await db.run(
        'UPDATE pages SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ?',
        [title, content, req.params.slug]
      );
    } else {
      await db.run(
        'INSERT INTO pages (slug, title, content) VALUES (?, ?, ?)',
        [req.params.slug, title, content]
      );
    }

    const page = await db.get('SELECT * FROM pages WHERE slug = ?', req.params.slug);
    res.json(page);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET all service times
router.get('/service-times/all', async (req, res) => {
  try {
    const db = getDatabase();
    const times = await db.all('SELECT * FROM service_times ORDER BY id ASC');
    res.json(times);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE service times (admin only)
router.put('/service-times/all', verifyToken, async (req, res) => {
  try {
    const { times } = req.body; // Array of { day, times }
    const db = getDatabase();

    // Clear existing
    await db.run('DELETE FROM service_times');

    // Insert new
    for (let time of times) {
      await db.run(
        'INSERT INTO service_times (day, times) VALUES (?, ?)',
        [time.day, JSON.stringify(time.hours)]
      );
    }

    const allTimes = await db.all('SELECT * FROM service_times ORDER BY id ASC');
    res.json(allTimes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
