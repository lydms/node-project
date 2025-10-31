const express = require('express');
const router = express.Router();
const Furniture = require('../models/furniture');
const Material = require('../models/material');

function requireAdmin(req,res,next){
  if(!req.session.user || req.session.user.role !== 'admin') return res.redirect('/login');
  next();
}

router.get('/stats', requireAdmin, async (req,res)=>{
  res.render('admin/stats');
});

module.exports = router;
