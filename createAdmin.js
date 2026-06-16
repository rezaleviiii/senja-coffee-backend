const bcrypt = require('bcryptjs')
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config()

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

async function createAdmin() {
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const { data, error } = await supabase
    .from('admins')
    .insert([{ username: 'admin', password: hashedPassword }])
  
  if (error) console.log('Error:', error.message)
  else console.log('Admin berhasil dibuat!')
}

createAdmin()