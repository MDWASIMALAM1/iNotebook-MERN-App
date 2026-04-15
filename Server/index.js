const connectToMongo=require('./db');
const express=require('express');

connectToMongo();
const app=express();

app.use(express.json());

//Routes avalable
app.use('/api/auth',require('./routes/auth'));
app.use('/api/notes',require('./routes/notes'))

app.listen(3000,()=>{
    console.log('Server is running on port 3000 on http://localhost:3000');
});