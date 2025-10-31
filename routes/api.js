const express = require('express');
const router = express.Router();
const Furniture = require('../models/furniture');

router.get('/stats/materials', async (req,res)=>{
  const data = await Furniture.aggregate([
    { $unwind: '$materials' },
    { $lookup: { from: 'materials', localField: 'materials', foreignField: '_id', as: 'mat' } },
    { $unwind: '$mat' },
    { $group: { _id: '$mat.name', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]).exec();
  res.json(data);
});

router.get('/stats/categories', async (req,res)=>{
  const data = await Furniture.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } }
  ]).exec();
  res.json(data);
});

module.exports = router;
