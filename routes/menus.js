const express = require('express')
const router = express.Router()
const { createClient } = require('@supabase/supabase-js')
const jwt = require('jsonwebtoken')

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

// Middleware cek token
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Token tidak ada' })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.admin = decoded
    next()
  } catch {
    res.status(401).json({ message: 'Token tidak valid' })
  }
}

// GET semua menu (public) — HARUS DI ATAS /:id
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('menus').select('*')
  if (error) return res.status(500).json({ message: error.message })
  res.json(data)
})

// GET menu by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params
  const { data, error } = await supabase
    .from('menus')
    .select('*')
    .eq('id', id)
    .single()
  if (error) return res.status(404).json({ message: 'Menu tidak ditemukan' })
  res.json(data)
})

// POST tambah menu (admin only)
router.post('/', authMiddleware, async (req, res) => {
  const { name, price, category, subcategory, image_url, is_available } = req.body
  const { data, error } = await supabase.from('menus').insert([
    { name, price, category, subcategory, image_url, is_available }
  ]).select()
  if (error) return res.status(500).json({ message: error.message })
  res.json(data[0])
})

// PUT edit menu (admin only)
router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params
  const { name, price, category, subcategory, image_url, is_available } = req.body
  const { data, error } = await supabase.from('menus').update(
    { name, price, category, subcategory, image_url, is_available }
  ).eq('id', id).select()
  if (error) return res.status(500).json({ message: error.message })
  res.json(data[0])
})

// DELETE hapus menu (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params
  const { error } = await supabase.from('menus').delete().eq('id', id)
  if (error) return res.status(500).json({ message: error.message })
  res.json({ message: 'Menu berhasil dihapus' })
})

module.exports = router