const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcrypt');

router.get('/login', (req,res)=> res.render('login'));
router.post('/login', async (req,res)=>{
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if(!user) return res.render('login', { error: 'Utilisateur inconnu' });
  const ok = await user.verifyPassword(password);
  if(!ok) return res.render('login', { error: 'Mot de passe incorrect' });
  req.session.user = { id: user._id, username: user.username, role: user.role };
  res.redirect('/');
});

router.get('/logout', (req,res)=>{
  req.session.destroy(()=> res.redirect('/'));
});

module.exports = router;
