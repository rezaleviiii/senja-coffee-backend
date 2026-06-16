const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')
require('dotenv').config()

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

const assetsDir = path.join(__dirname, '../senja-coffee/src/assets')

async function uploadImages() {
  const files = fs.readdirSync(assetsDir)
  const imageFiles = files.filter(f => /\.(webp|png|jpg|jpeg|svg)$/i.test(f))

  console.log(`Ditemukan ${imageFiles.length} gambar, mulai upload...`)

  for (const file of imageFiles) {
    const filePath = path.join(assetsDir, file)
    const fileBuffer = fs.readFileSync(filePath)
    const ext = path.extname(file).toLowerCase()
    const mimeType = ext === '.svg' ? 'image/svg+xml' : 
                     ext === '.webp' ? 'image/webp' :
                     ext === '.png' ? 'image/png' : 'image/jpeg'

    const { error } = await supabase.storage
      .from('menu-images')
      .upload(file, fileBuffer, { contentType: mimeType, upsert: true })

    if (error) {
      console.log(`❌ Gagal: ${file} — ${error.message}`)
    } else {
      console.log(`✅ Berhasil: ${file}`)
    }
  }

  console.log('\nSelesai! Semua gambar sudah di Supabase Storage.')
}

uploadImages()