const Books=require('../model/bookSchema');
const Category = require('../model/categorySchema');

const loadBookPage = async (req,res)=>{
    try{

        const books = await Books.find();
        const categories = await Category.find();

        const booksWithOffer = books.map(book => {

            const category = categories.find(
                c => c.name === book.category
            );

            const offer = category ? category.offerPercentage : 0;

            const offerPrice =
                book.price - (book.price * offer / 100);

            return {
                ...book._doc,
                offerPrice: Number(offerPrice.toFixed(2)),
                offerPercentage: offer
            };
        });

        res.render('User/books',{
            book: booksWithOffer
        });

    }catch(err){
        console.log(err);
    }
}

const loadCodingBooks = async (req,res)=>{
    try{

        const books = await Books.find({ category: 'Coding' });
        const categories = await Category.find();

        const booksWithOffer = books.map(book => {

            const category = categories.find(
                c => c.name === book.category
            );

            const offer = category ? category.offerPercentage : 0;

            const offerPrice =
                book.price - (book.price * offer / 100);

            return {
                ...book._doc,
                offerPrice: Number(offerPrice.toFixed(2)),
                offerPercentage: offer
            };
        });

        res.render('User/books', {
            book: booksWithOffer
        });

    } catch(err) {
        console.log(err);
        res.status(500).send('an error occured');
    }
}

const loadNoncodingBooks = async (req,res)=>{
    try{

        const books = await Books.find({ category: 'Non-Coding' });
        const categories = await Category.find();

        const booksWithOffer = books.map(book => {

            const category = categories.find(
                c => c.name === book.category
            );

            const offer = category ? category.offerPercentage : 0;

            const offerPrice =
                book.price - (book.price * offer / 100);

            return {
                ...book._doc,
                offerPrice: Number(offerPrice.toFixed(2)),
                offerPercentage: offer
            };
        });

        res.render('User/books', {
            book: booksWithOffer
        });

    }catch(err){
        console.log(err);
        res.status(500).send('An error occured');
    }
}

module.exports={
    loadBookPage,
    loadCodingBooks,
    loadNoncodingBooks
}