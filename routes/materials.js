const express = require('express');
const router = express.Router();
const Material = require('../models/material');
const Furniture = require('../models/furniture');

router.get('/', async (req,res)=>{
  const materials = await Material.find().populate('company').exec();
  res.render('materials/index', { materials });
});

router.get('/:id', async (req,res)=>{
  const mat = await Material.findById(req.params.id).populate('company').exec();
  const furnitures = await Furniture.find({ materials: mat._id }).exec();
  res.render('materials/show', { mat, furnitures });
});

router.get('/keyword/:keyword', async (req,res)=>{
  const keyword = req.params.keyword;
  const furnitures = await Furniture.find({ keywords: keyword }).populate('materials').exec();
  res.render('materials/keyword', { keyword, furnitures });
});

module.exports = router;
