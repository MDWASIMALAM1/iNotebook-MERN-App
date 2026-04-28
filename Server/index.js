const connectToMongo=require('./db');
const express=require('express');
var cors = require('cors');

connectToMongo();
const app=express();
app.use(cors());
app.use(express.json());

//Routes avalable
app.use('/api/auth',require('./routes/auth'));
app.use('/api/notes',require('./routes/notes'))

app.listen(5000,()=>{
    console.log('iNotebook backend is running on port 5000 on http://localhost:5000');
});