const Admin=require('../../model/adminSchema');
const bcrypt=require('bcrypt');
const loadLoginPage=async(req,res)=>{
    res.render('Admin/login');

};
const login=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const admin=await Admin.findOne({email});
        if(!admin){
            return res.render('Admin/login',{
                message:"Email is incorrected"
            });
        }
        let passwordMatch=await bcrypt.compare(password,admin.password);
        if(passwordMatch){
            return res.redirect('/Admin/dashboard');
        }else{
            return res.render('Admin/login',{
                message:"Password is incorrected,Please check the password"
            });
        }
    }catch(err){
        console.log(err);
        
    }
}
module.exports={
    loadLoginPage,
    login
}