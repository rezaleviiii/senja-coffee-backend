const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body

  try {
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .eq('username', username)
      .single()

    if (error || !data) {
      return res.status(401).json({ message: 'Username tidak ditemukan' })
    }

    const validPassword = await bcrypt.compare(password, data.password)
    if (!validPassword) {
      return res.status(401).json({ message: 'Password salah' })
    }

    const token = jwt.sign(
      { id: data.id, username: data.username },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    )

    res.json({ token, username: data.username })
  } catch (err) {
  console.log('Error detail:', err)
  res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router