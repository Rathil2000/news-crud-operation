const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { boolean } = require("joi");
const registerSchema = mongoose.Schema({

    userName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        // validate: {
        //     validator: function (value) {

        //         return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        //     },
        //     message: 'Invalid email format',
        // },
    },
    mobile: {
        type: Number,
        required: true,
        validate: {
            validator: function (value) {

                return /^\d{10}$/.test(value);
            },
            message: 'Invalid mobile number format',
        },
    },
    password: {
        type: String,
        required: true
    },
    confirmPassword: {
        type: String,
        required: true
    },
    token: {
        type: String,
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    }

}, { underscored: true, timestamps: false });

registerSchema.pre('save',async function(next){
        if( this.isModified('password')){
            this.password=bcrypt.hash(this.password, 12);
            this.confirmPassword = bcrypt.hash(this.confirmPassword, 12);
        };
        next();
})

const Register = mongoose.model('register', registerSchema);
module.exports = Register;