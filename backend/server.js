const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DB_FILE = path.join(__dirname, 'db.json');
const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123'; // change in production
const JWT_SECRET = process.env.JWT_SECRET || 'secret-jewelita';

function readDB(){ return JSON.parse(fs.readFileSync(DB_FILE)); }
function writeDB(data){ fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)); }

app.get('/api/ping', (req,res)=> res.json({ok:true}));

app.get('/api/products', (req,res)=>{
  const db = readDB();
  res.json(db.products || []);
});

app.get('/api/products/:id', (req,res)=>{
  const db = readDB();
  const p = db.products.find(x => x.id === req.params.id);
  if(!p) return res.status(404).json({error:'Not found'});
  res.json(p);
});

function auth(req,res,next){
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({error:'Missing token'});
  const token = h.split(' ')[1];
  try{
    const data = jwt.verify(token, JWT_SECRET);
    if(data.role === 'admin') return next();
    return res.status(403).json({error:'Forbidden'});
  }catch(e){ return res.status(401).json({error:'Invalid token'}); }
}

app.post('/api/admin/products', auth, (req,res)=>{
  const db = readDB();
  const p = req.body;
  p.id = 'p'+Date.now();
  db.products.unshift(p);
  writeDB(db);
  res.json(p);
});

app.put('/api/admin/products/:id', auth, (req,res)=>{
  const db = readDB();
  const idx = db.products.findIndex(x=>x.id===req.params.id);
  if(idx===-1) return res.status(404).json({error:'Not found'});
  db.products[idx] = {...db.products[idx], ...req.body};
  writeDB(db);
  res.json(db.products[idx]);
});

app.delete('/api/admin/products/:id', auth, (req,res)=>{
  const db = readDB();
  db.products = db.products.filter(x=>x.id!==req.params.id);
  writeDB(db);
  res.json({ok:true});
});

app.post('/api/orders', (req,res)=>{
  const db = readDB();
  const order = req.body;
  order.id = 'o'+Date.now();
  order.createdAt = new Date().toISOString();
  db.orders.unshift(order);
  writeDB(db);
  res.json({ok:true, orderId: order.id});
});

app.post('/api/admin/login', async (req,res)=>{
  const {username, password} = req.body;
  if(username !== 'admin') return res.status(401).json({error:'Invalid'});
  if(password !== ADMIN_PASS) return res.status(401).json({error:'Invalid'});
  const token = jwt.sign({role:'admin', user:'admin'}, JWT_SECRET, {expiresIn:'12h'});
  res.json({token});
});

app.use('/public', express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
