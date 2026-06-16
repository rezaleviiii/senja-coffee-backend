require('dotenv').config()
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

const BASE_URL = `${process.env.SUPABASE_URL}/storage/v1/object/public/menu-images`

const menus = [
  // KOPI
  { name: "Espresso", price: 15000, category: "kopi", subcategory: "kopi-hitam", image_url: `${BASE_URL}/espresso.webp`, is_available: true },
  { name: "Americano", price: 18000, category: "kopi", subcategory: "kopi-hitam", image_url: `${BASE_URL}/americano.webp`, is_available: true },
  { name: "Kopi Tubruk", price: 12000, category: "kopi", subcategory: "kopi-hitam", image_url: `${BASE_URL}/kopitubruk.webp`, is_available: true },
  { name: "Vietnam Drip", price: 20000, category: "kopi", subcategory: "kopi-hitam", image_url: `${BASE_URL}/vietnamdrip.webp`, is_available: true },
  { name: "Long Black", price: 18000, category: "kopi", subcategory: "kopi-hitam", image_url: `${BASE_URL}/longblack.webp`, is_available: true },
  { name: "Cappuccino", price: 22000, category: "kopi", subcategory: "kopi-susu", image_url: `${BASE_URL}/cappuccino.webp`, is_available: true },
  { name: "Latte", price: 22000, category: "kopi", subcategory: "kopi-susu", image_url: `${BASE_URL}/latte.webp`, is_available: true },
  { name: "Kopi Susu Gula Aren", price: 18000, category: "kopi", subcategory: "kopi-susu", image_url: `${BASE_URL}/kopi-susu.webp`, is_available: true },
  { name: "Caramel Macchiato", price: 25000, category: "kopi", subcategory: "kopi-susu", image_url: `${BASE_URL}/caramelmacchiato.webp`, is_available: true },
  { name: "Mocha", price: 25000, category: "kopi", subcategory: "kopi-susu", image_url: `${BASE_URL}/mocha.webp`, is_available: true },
  { name: "Es Kopi Pandan", price: 22000, category: "kopi", subcategory: "kopi-susu", image_url: `${BASE_URL}/eskopipandan.webp`, is_available: true },
  { name: "Affogato", price: 28000, category: "kopi", subcategory: "kopi-dessert", image_url: `${BASE_URL}/affogato.webp`, is_available: true },
  // NON KOPI
  { name: "Matcha Latte", price: 25000, category: "non-kopi", subcategory: "latte-nonkopi", image_url: `${BASE_URL}/matchalatte.webp`, is_available: true },
  { name: "Chocolate", price: 22000, category: "non-kopi", subcategory: "latte-nonkopi", image_url: `${BASE_URL}/chocolate.webp`, is_available: true },
  { name: "Red Velvet", price: 23000, category: "non-kopi", subcategory: "latte-nonkopi", image_url: `${BASE_URL}/redvelvet.webp`, is_available: true },
  { name: "Taro Latte", price: 23000, category: "non-kopi", subcategory: "latte-nonkopi", image_url: `${BASE_URL}/tarolatte.webp`, is_available: true },
  { name: "Thai Tea", price: 20000, category: "non-kopi", subcategory: "teh-susu", image_url: `${BASE_URL}/thaitea.webp`, is_available: true },
  { name: "Milk Tea", price: 20000, category: "non-kopi", subcategory: "teh-susu", image_url: `${BASE_URL}/milktea.webp`, is_available: true },
  { name: "Lemon Tea", price: 15000, category: "non-kopi", subcategory: "teh-buah", image_url: `${BASE_URL}/lemontea.webp`, is_available: true },
  { name: "Strawberry Yakult", price: 20000, category: "non-kopi", subcategory: "teh-buah", image_url: `${BASE_URL}/strawberryyakult.webp`, is_available: true },
  { name: "Lychee Tea", price: 18000, category: "non-kopi", subcategory: "teh-buah", image_url: `${BASE_URL}/lycheetea.webp`, is_available: true },
  { name: "Mineral Water", price: 8000, category: "non-kopi", subcategory: "air-mineral", image_url: `${BASE_URL}/mineral.webp`, is_available: true },
  // MAKANAN
  { name: "Croissant", price: 25000, category: "makanan", subcategory: "pastry-manis", image_url: `${BASE_URL}/croissant.webp`, is_available: true },
  { name: "Banana Bread", price: 20000, category: "makanan", subcategory: "pastry-manis", image_url: `${BASE_URL}/bananabread.webp`, is_available: true },
  { name: "Cheesecake", price: 30000, category: "makanan", subcategory: "pastry-manis", image_url: `${BASE_URL}/cheesecake.webp`, is_available: true },
  { name: "Tiramisu", price: 32000, category: "makanan", subcategory: "pastry-manis", image_url: `${BASE_URL}/tiramisu.webp`, is_available: true },
  { name: "French Fries", price: 18000, category: "makanan", subcategory: "camilan-gurih", image_url: `${BASE_URL}/frenchfries.webp`, is_available: true },
  { name: "Chicken Wings", price: 28000, category: "makanan", subcategory: "camilan-gurih", image_url: `${BASE_URL}/chickenwings.webp`, is_available: true },
  { name: "Club Sandwich", price: 27000, category: "makanan", subcategory: "camilan-gurih", image_url: `${BASE_URL}/clubsandwich.webp`, is_available: true },
  { name: "Beef Burger", price: 35000, category: "makanan", subcategory: "makanan-berat", image_url: `${BASE_URL}/beefburger.webp`, is_available: true },
  { name: "Spaghetti Carbonara", price: 32000, category: "makanan", subcategory: "makanan-berat", image_url: `${BASE_URL}/carbonara.webp`, is_available: true },
  { name: "Nasi Goreng", price: 28000, category: "makanan", subcategory: "makanan-berat", image_url: `${BASE_URL}/nasigoreng.webp`, is_available: true },
  { name: "Waffle", price: 25000, category: "makanan", subcategory: "camilan-manis", image_url: `${BASE_URL}/waffle.webp`, is_available: true },
  { name: "Donut", price: 12000, category: "makanan", subcategory: "camilan-manis", image_url: `${BASE_URL}/donut.webp`, is_available: true },
  { name: "Pisang Goreng", price: 15000, category: "makanan", subcategory: "camilan-manis", image_url: `${BASE_URL}/pisanggoreng.webp`, is_available: true },
]

async function importMenus() {
  console.log('Mulai import 35 menu ke Supabase...')

  const { data, error } = await supabase.from('menus').insert(menus).select()

  if (error) {
    console.log('❌ Error:', error.message)
  } else {
    console.log(`✅ Berhasil import ${data.length} menu!`)
  }
}

importMenus()