const User=require('../model/User');
const Category=require('../model/categorySchema');
const Wishlist=require('../model/wishlistSchema');
const Book=require('../model/bookSchema');
const loadCartPage = async (req,res)=>{
    try{

        const userId = req.user.userId;

        const user = await User.findById(userId)
            .populate('cart.itemId');

        const categories = await Category.find();

        const validCart = user.cart.filter(item => item.itemId);

        const cartWithOffer = validCart.map(item => {

            const category = categories.find(
                c => c.name === item.itemId.category
            );

            const offer = category ? category.offerPercentage : 0;

            const offerPrice =
                item.itemId.price - (item.itemId.price * offer / 100);

            return {
                ...item._doc,
                offerPrice: Number(offerPrice.toFixed(2)),
                offerPercentage: offer
            };
        });

        const totalAmount = cartWithOffer.reduce((total,item)=>{
            return total + (item.offerPrice * item.quantity);
        },0);

        const totalItems = cartWithOffer.reduce(
            (total,item)=> total + item.quantity,0
        );

        res.render('User/cart',{
            cart: cartWithOffer,
            totalAmount,
            totalItems
        });
}catch(err){
    console.log(err);
    res.status(500).send('Cart page not loaded properly . Please contact the Admistrator');
    
}
}

const addToCart = async (req, res) => {
    try {

        const userId = req.user.userId;
        const itemId = req.params.id;
        const itemType = req.params.type;

        const user = await User.findById(userId);

        const book = await Book.findById(itemId);

        if (!book) {
            return res.status(404).send("Book not found");
        }

        const exists = user.cart.find(
            item =>
                item.itemId.toString() === itemId &&
                item.itemType === itemType
        );

        if (exists) {

            // Check stock before increasing quantity
            if (exists.quantity >= book.stock) {
                return res.send(`
                    <script>
                        alert("Only ${book.stock} items are in stock");
                        window.location.href="/cart";
                    </script>
                `);
            }

            exists.quantity += 1;

        } else {

            // Check if book itself is out of stock
            if (book.stock <= 0) {
                return res.send(`
                    <script>
                        alert("Book is out of stock");
                        window.location.href="/books";
                    </script>
                `);
            }

            user.cart.push({
                itemId: itemId,
                itemType: itemType,
                quantity: 1
            });
        }

        await user.save();

        await Wishlist.findOneAndUpdate(
            { userId },
            {
                $pull: {
                    items: {
                        itemId: itemId
                    }
                }
            }
        );

        res.redirect('/cart');

    } catch (err) {
        console.log(err);
        res.status(500).send(
            'Product not added to cart. Please contact your Administrator'
        );
    }
};
const removeCart=async(req,res)=>{
    try{
    const userId=req.user.userId;
    const itemId=req.params.id;
    const user=await User.findById(userId);
    user.cart=user.cart.filter(item=>item.itemId.toString()!==itemId);
    await user.save();
    res.redirect('/cart');
}catch(err){
    console.log(err);
    res.status(500).send('Not Removed . Please Contact the Admistrator')
    
}
}



module.exports={
    loadCartPage,
    addToCart,
    removeCart,
    
}
