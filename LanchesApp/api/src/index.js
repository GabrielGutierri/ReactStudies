const express = require("express");
const cors = require('cors');
const server = express(); 
server.use(express.json());
server.use(cors());

server.get('/health', (req, res)=> {
  res.send('<p>everything is alright</p>');
});  

const studentRoutes = require('./routes/studentRoutes');
const authorizationRoutes = require('./routes/authorizationRoutes');

server.use('/student', studentRoutes);
server.use('/authorization', authorizationRoutes);

server.listen(3000, () => {
    console.log('API online');
});