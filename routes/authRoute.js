const express=require('express');
const router=express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');
const {loadRegisterPage,registerUser,loadLoginPage,loginUser}=require('../controllers/authController');
router.get('/register',loadRegisterPage);
router.post('/register',registerUser);
router.get('/login',loadLoginPage);
router.post('/login',loginUser);
router.get(
    '/auth/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

router.get(
    '/auth/google/callback',
    passport.authenticate('google', {
        session: false,
        failureRedirect: '/login'
    }),
    (req, res) => {

        const token = jwt.sign(
            {
                userId: req.user._id
            },
            process.env.SECRET_KEY,
            {
                expiresIn: '7d'
            }
        );

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.redirect('/dashboard');
    }
);
module.exports=router