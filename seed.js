require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Company = require('./models/company');
const Material = require('./models/material');
const User = require('./models/user');
const Furniture = require('./models/furniture');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/furniture_app';

async function seed(){
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to', MONGODB_URI);

  await Company.deleteMany({});
  await Material.deleteMany({});
  await User.deleteMany({});
  await Furniture.deleteMany({});

  const bbois = await Company.create({ name: 'BBois', contact: 'contact@bbois.example' });
  const metalo = await Company.create({ name: 'MetaLo', contact: 'contact@metalo.example' });
  const pplastique = await Company.create({ name: 'pPlastique', contact: 'contact@pplastique.example' });

  const frene = await Material.create({ name: 'Frêne', type: 'Bois', company: bbois._id, keywords: ['clair','durable'], description: 'Bois clair, bonne tenue.' });
  const chene = await Material.create({ name: 'Chêne', type: 'Bois', company: bbois._id, keywords: ['rustique'], description: 'Bois robuste.' });
  const noyer = await Material.create({ name: 'Noyer', type: 'Bois', company: bbois._id, keywords: ['luxueux'], description: 'Bois sombre et dense.' });
  const acier = await Material.create({ name: 'Acier inox', type: 'Fer', company: metalo._id, keywords: ['inox'], description: 'Acier inoxydable.' });
  const aluminium = await Material.create({ name: 'Aluminium', type: 'Fer', company: metalo._id, keywords: ['léger'], description: 'Métal léger.' });
  const plastique = await Material.create({ name: 'Plastique', type: 'Plastique', company: pplastique._id, keywords: ['léger','économique'], description: 'Matière synthétique.' });

  const salt = await bcrypt.genSalt(10);
  const adminHash = await bcrypt.hash('admin123', salt);
  const userHash = await bcrypt.hash('user123', salt);
  const admin = await User.create({ username: 'admin', passwordHash: adminHash, role: 'admin' });
  const user = await User.create({ username: 'user', passwordHash: userHash, role: 'user' });

  await Furniture.create({
    title: 'Armoire rustique',
    category: 'Armoire',
    materials: [chene._id, acier._id],
    keywords: ['rustique','grand'],
    description: 'Armoire en chêne avec renforts acier',
    createdBy: admin._id
  });
  await Furniture.create({
    title: 'Etagère moderne',
    category: 'Etagere',
    materials: [aluminium._id, plastique._id],
    keywords: ['moderne','léger'],
    description: 'Etagère aluminium et panneaux plastique',
    createdBy: admin._id
  });
  await Furniture.create({
    title: 'Armoire luxe',
    category: 'Armoire',
    materials: [noyer._id],
    keywords: ['luxueux'],
    description: 'Petite armoire en noyer',
    createdBy: user._id
  });
  await Furniture.create({
    title: 'Etagère claire',
    category: 'Etagere',
    materials: [frene._id],
    keywords: ['clair','naturel'],
    description: 'Etagère simple en frêne',
    createdBy: user._id
  });

  console.log('Seed done.');
  mongoose.disconnect();
}

seed().catch(err=>{ console.error(err); process.exit(1); });
