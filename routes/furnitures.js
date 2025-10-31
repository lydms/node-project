const express = require('express');
const router = express.Router();
const Furniture = require('../models/furniture');
const Material = require('../models/material');

function requireAuth(req,res,next){
  if(!req.session.user) return res.redirect('/login');
  next();
}

router.get('/', async (req,res)=>{
  const items = await Furniture.find().populate('materials').exec();
  res.render('furnitures/index', { items });
});

router.get('/new', requireAuth, async (req,res)=>{
  const materials = await Material.find();
  res.render('furnitures/new', { materials });
});

router.post('/create', requireAuth, async (req,res)=>{
  const { title, category, materials, keywords, description } = req.body;
  const mats = Array.isArray(materials)?materials:(materials? [materials]:[]);
  const item = new Furniture({
    title,
    category,
    materials: mats,
    keywords: (keywords||'').split(',').map(k=>k.trim()).filter(Boolean),
    description,
    createdBy: req.session.user.id
  });
  await item.save();
  res.redirect('/furnitures');
});

router.get('/:id', async (req,res)=>{
  const item = await Furniture.findById(req.params.id).populate('materials').exec();
  res.render('furnitures/show', { item });
});

router.delete('/:id', requireAuth, async (req,res)=>{
  await Furniture.findByIdAndDelete(req.params.id);
  res.redirect('/furnitures');
});

module.exports = router;
