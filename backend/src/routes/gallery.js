import express from 'express';
import { getDatabase } from '../config/database.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

const VALID_CATEGORIES = [
  'corpus-christi',
  'vigilia-pascal',
  'natal',
  'eventos',
  'retiros',
  'semana-santa',
  'triduo-pascal'
];

// GET all albums with images
router.get('/albums', async (req, res) => {
  try {
    const db = getDatabase();
    const albums = await db.all(
      'SELECT * FROM gallery_albums ORDER BY category ASC'
    );

    for (let album of albums) {
      album.images = await db.all(
        'SELECT id, image_url, caption, order_index FROM gallery_images WHERE album_id = ? ORDER BY order_index ASC',
        album.id
      );
    }

    res.json(albums);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET images by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    
    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: 'Categoria inválida' });
    }

    const db = getDatabase();
    const album = await db.get(
      'SELECT * FROM gallery_albums WHERE category = ?',
      category
    );

    if (!album) {
      return res.json({ id: null, title: category, category, images: [] });
    }

    const images = await db.all(
      'SELECT id, image_url, caption, order_index FROM gallery_images WHERE album_id = ? ORDER BY order_index ASC',
      album.id
    );

    res.json({ ...album, images });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE album (admin only)
router.post('/albums', verifyToken, async (req, res) => {
  try {
    const { title, category, description } = req.body;

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: 'Categoria inválida' });
    }

    const db = getDatabase();
    const result = await db.run(
      'INSERT INTO gallery_albums (title, category, description) VALUES (?, ?, ?)',
      [title, category, description]
    );

    const album = await db.get('SELECT * FROM gallery_albums WHERE id = ?', result.lastID);
    album.images = [];

    res.status(201).json(album);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ADD image to album (admin only)
router.post('/albums/:album_id/images', verifyToken, async (req, res) => {
  try {
    const { image_url, caption, order_index } = req.body;
    const db = getDatabase();

    const result = await db.run(
      'INSERT INTO gallery_images (album_id, image_url, caption, order_index) VALUES (?, ?, ?, ?)',
      [req.params.album_id, image_url, caption, order_index || 0]
    );

    const image = await db.get('SELECT * FROM gallery_images WHERE id = ?', result.lastID);
    res.status(201).json(image);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE image (admin only)
router.delete('/images/:image_id', verifyToken, async (req, res) => {
  try {
    const db = getDatabase();
    await db.run('DELETE FROM gallery_images WHERE id = ?', req.params.image_id);
    res.json({ message: 'Imagem removida' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE album (admin only)
router.delete('/albums/:album_id', verifyToken, async (req, res) => {
  try {
    const db = getDatabase();
    await db.run('DELETE FROM gallery_albums WHERE id = ?', req.params.album_id);
    res.json({ message: 'Álbum deletado' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
