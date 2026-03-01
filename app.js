const dotenv = require('dotenv');
const express = require('express');

const app = express();
dotenv.config();

app.get('/',(req,res)=>{
  res.send('welcome');
})



module.exports = app;




