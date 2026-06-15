const jwt = require('jsonwebtoken');
const UserRepo = require("../repo/UserRepository")
const bcrypt = require("bcrypt")


exports.create_token = async (req,res)=>{
    const email = req.body.email
    const pass = req.body.password
    const tryingtouser = await UserRepo.findUserByEmail(email)
    console.log("body",req.body)

    console.log({email,body:req.body,tryingtouser})


    if (tryingtouser == undefined){
        return res.status(401).send("Wrong User or password")
    }
    
    const match = await bcrypt.compare(pass,tryingtouser.password)
    if (match){
        return res.status(401).send("Wrong User or password")

    }
    
    const token = jwt.sign({ id: tryingtouser.id_user, role:tryingtouser.id_user_type }, process.env.JWT_SECRET||"your_secret_key", { expiresIn: '8d' });
    res.json(token)
    return res.status(200).send()
}


exports.validate_token = async (req,res)=>{
    const token = req.headers.authorization.replace("Bearer ","")
    const ExpectedRoles = req.body.expected_roles

    try{
        const verified = jwt.verify(token,process.env.JWT_SECRET||"your_secret_key")
        const realuser = await UserRepo.findUserByID(verified.id)
        if (realuser.id_user_type != verified.role) throw new Error("Token / User Role Mismatch");

        if (ExpectedRoles != undefined){
            const RolesMatched = ExpectedRoles.filter((it)=>it == verified.role);
            if (RolesMatched.length == 0) throw new Error("Role Unauthorized")        
        }
        return res.status(200).send("authorized yipeee")
    }catch(err){
        return res.status(401).send("Unauthorized")


    }
}

exports.get_token_user = async (req,res)=>{
    console.log(req.headers.authorization)
    const token = (req.headers.authorization||"").replace("Bearer ","")

    try{
        const verified = jwt.verify(token,process.env.JWT_SECRET||"your_secret_key")
        const realuser = await UserRepo.findUserByID(verified.id)
        if (realuser.id_user_type != verified.role) throw new Error("Token / User Role Mismatch");
        return res.status(200).json(realuser).send("authorized yipeee")

    }catch(err){
        console.log(err)
        return res.status(403).send("Bad Token")

    }

}



exports.validate_admin = async (req,res)=>{
    req.body.expected_roles = [2]
    exports.validate_token(req,res)

}











