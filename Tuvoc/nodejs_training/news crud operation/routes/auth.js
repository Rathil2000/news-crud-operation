const express = require('express');
const router = express.Router();
const Register = require("../models/registerModel");
const { register,verifymail,forgotpassword,resetpassword, resetpassworduser } = require('../controllers/registerController');
const {login,logout} = require("../controllers/loginController")

// const { body, validationResult } = require('express-validator');

// const validateUserData = [
//     body('email').isEmail().withMessage('Invalid email format'),
  
//     body('mobile').isMobilePhone().withMessage('Invalid mobile number format'),
//   ];
router.post('/register',register)
// (req,res)=>{
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }

//     const { email, mobile } = req.body;
  
//     res.json({ message: 'User data received successfully' });
// });
router.post('/login', login);
router.post('/logout', logout);
router.get('/mail-verification', verifymail);

router.post('/forget-password',  forgotpassword)
router.get('/reset-password',resetpassword);
router.post('/reset-password',resetpassworduser);
module.exports = router;
