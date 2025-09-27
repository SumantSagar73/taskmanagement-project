const connectDB = require('../config/db')
const User = require('../models/userModel')
require('dotenv').config()

async function run() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/taskdb'
  await connectDB(uri)
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@example.com'
  const username = process.env.SEED_ADMIN_USERNAME || 'admin'
  const password = process.env.SEED_ADMIN_PASSWORD || 'password'
  let user = await User.findOne({ email })
  if (user) {
    console.log('Admin user already exists:', email)
    if (user.role !== 'admin') {
      user.role = 'admin'
      await user.save()
      console.log('Updated existing user to admin')
    }
    process.exit(0)
  }
  user = await User.create({ username, email, password, role: 'admin' })
  console.log('Created admin user:', email, 'password:', password)
  process.exit(0)
}

run().catch(err => { console.error(err); process.exit(1) })
