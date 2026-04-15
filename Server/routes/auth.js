const express =require('express');
const User = require('../models/User');
const router=express.Router();
const {body, validationResult}=require('express-validator');

router.post('/',[
    body('name').not().isEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').isLength({min: 5}).withMessage('Password must be at least 5 characters long')
],(req,res)=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
    }
   User.create({
    name:req.body.name,
    email:req.body.email,
    password:req.body.password}).then(user=>{
        return res.json(user);
    }).catch(err=>{
        console.log(err);
        return res.status(500).json({error: 'Internal Server Error'});
    });
})

module.exports=router;