const express=require('express');
const router=express.Router();
router.get('/logout',(req,res)=>{
    try{
    res.clearCookie('token');
    res.redirect('/login');
    }catch(err){
        console.log(err);
        
    }
})

module.exports=router;

