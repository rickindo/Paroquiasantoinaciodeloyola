import express from 'express';
import { getDatabase } from '../config/database.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// GET all pastorals with coordinators
router.get('/', async (req, res) => {
  try {
    const db = getDatabase();
    const pastorals = await db.all('SELECT * FROM pastorals ORDER BY name ASC');

    for (let pastoral of pastorals) {
      pastoral.coordinators = await db.all(
        'SELECT id, name, role, image_url, email, phone FROM coordinators WHERE pastoral_id = ?',
        pastoral.id
      );
    }

    res.json(pastorals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single pastoral
router.get('/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const pastoral = await db.get('SELECT * FROM pastorals WHERE id = ?', req.params.id);

    if (!pastoral) {
      return res.status(404).json({ error: 'Pastoral não encontrada' });
    }

    pastoral.coordinators = await db.all(
      'SELECT id, name, role, image_url, email, phone FROM coordinators WHERE pastoral_id = ?',
      pastoral.id
    );

    res.json(pastoral);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE pastoral (admin only)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { name, description, image_url } = req.body;
    const db = getDatabase();

    const result = await db.run(
      'INSERT INTO pastorals (name, description, image_url) VALUES (?, ?, ?)',
      [name, description, image_url]
    );

    const pastoral = await db.get('SELECT * FROM pastorals WHERE id = ?', result.lastID);
    pastoral.coordinators = [];

    res.status(201).json(pastoral);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// UPDATE pastoral (admin only)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { name, description, image_url } = req.body;
    const db = getDatabase();

    await db.run(
      'UPDATE pastorals SET name = ?, description = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, description, image_url, req.params.id]
    );

    const pastoral = await db.get('SELECT * FROM pastorals WHERE id = ?', req.params.id);
    pastoral.coordinators = await db.all(
      'SELECT id, name, role, image_url, email, phone FROM coordinators WHERE pastoral_id = ?',
      pastoral.id
    );

    res.json(pastoral);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE pastoral (admin only)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const db = getDatabase();
    await db.run('DELETE FROM pastorals WHERE id = ?', req.params.id);
    res.json({ message: 'Pastoral deletada' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// COORDINATORS ENDPOINTS
router.post('/:id/coordinators', verifyToken, async (req, res) => {
  try {
    const { name, role, image_url, email, phone } = req.body;
    const db = getDatabase();

    const result = await db.run(
      'INSERT INTO coordinators (pastoral_id, name, role, image_url, email, phone) VALUES (?, ?, ?, ?, ?, ?)',
      [req.params.id, name, role, image_url, email, phone]
    );

    const coordinator = await db.get('SELECT * FROM coordinators WHERE id = ?', result.lastID);
    res.status(201).json(coordinator);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:pastoral_id/coordinators/:coordinator_id', verifyToken, async (req, res) => {
  try {
    const { name, role, image_url, email, phone } = req.body;
    const db = getDatabase();

    await db.run(
      'UPDATE coordinators SET name = ?, role = ?, image_url = ?, email = ?, phone = ? WHERE id = ? AND pastoral_id = ?',
      [name, role, image_url, email, phone, req.params.coordinator_id, req.params.pastoral_id]
    );

    const coordinator = await db.get('SELECT * FROM coordinators WHERE id = ?', req.params.coordinator_id);
    res.json(coordinator);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:pastoral_id/coordinators/:coordinator_id', verifyToken, async (req, res) => {
  try {
    const db = getDatabase();
    await db.run('DELETE FROM coordinators WHERE id = ? AND pastoral_id = ?', 
      [req.params.coordinator_id, req.params.pastoral_id]);
    res.json({ message: 'Coordenador removido' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
