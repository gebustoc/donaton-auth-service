const jwt = require('jsonwebtoken');
const UserRepo = require("../repo/UserRepository")

exports.create_token = async (req,res)=>{
    const email = req.body.email 
    const pass = req.body.password
    const tryingtouser = await UserRepo.findUserByEmail(email)
    
    
    if (tryingtouser == undefined){
        res.status(401).send("Wrong User or password")
        return
    }
    
    if (tryingtouser.password != pass){
        res.status(401).send("Wrong User or password")
        return
    }
    
    const token = jwt.sign({ id: tryingtouser.id_user, role:tryingtouser.id_user_type }, "your_secret_key", { expiresIn: '8d' });
    res.json(token)
    res.status(200).send()
}


exports.validate_token = async (req,res)=>{
    const token = req.body.token
    const ExpectedRoles = req.body.expected_roles
    
    try{
        const verified = jwt.verify(token,"your_secret_key")
        if (ExpectedRoles != undefined){
            const realuser = await UserRepo.findUserByID(verified.id)
            if (realuser.id_user_type != verified.role) throw new Error("Token / User Role Mismatch");

            const RolesMatched = ExpectedRoles.filter((it)=>it == verified.role);
            if (RolesMatched.length == 0) throw new Error("Role Unauthorized")        
        }
        res.status(200).send("authorized yipeee")   
    }catch(err){
        res.status(401).send("Unauthorized")
        return

    }
    
}








