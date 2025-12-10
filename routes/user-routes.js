const express = require('express')
const router=express.Router();
module.exports=router;

const{
    registerUser,
    loginUser
}=require('../controller/user-controller')

router.post('/',registerUser)
router.get('/',loginUser)