const Wallet=require('../model/walletSchema');
const loadWalletPage=async(req,res)=>{
    try{
    const userId=req.user.userId;
    let wallet=await Wallet.findOne({userId});
    if(!wallet){
        wallet=await Wallet.create({
            userId,
            balance:0
        })
    }
    res.render('User/wallet',{
        wallet,
        transactions: wallet.transactions || []
    })
    }catch(err){
        console.log(err);
        res.status(500).send('cannot find the wallet');
        
    }
}
module.exports={
    loadWalletPage
}