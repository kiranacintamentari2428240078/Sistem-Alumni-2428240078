require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt'); // pakai yang sama dengan authController.js (bcrypt atau bcryptjs)
const User = require('../models/userModel');

const username = process.argv[2] || 'admin';
const password = process.argv[3] || 'admin1234';

(async () => {
  try {
    await mongoose.connect(process.env.DB_URI);

    const ada = await User.findOne({ username });
    if (ada) {
      ada.role = 'admin';
      await ada.save();
      console.log(`User "${username}" sudah ada, role dinaikkan jadi admin`);
    } else {
      const hash = await bcrypt.hash(password, 10);
      await User.create({ username, password: hash, role: 'admin' });
      console.log(`Admin "${username}" berhasil dibuat`);
    }
  } catch (err) {
    console.error('Gagal:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();