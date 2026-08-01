import User from "../models/User.js"
import Use from "../models/User.js"


//Register a new user
const registerUser = async (req, res) =>{
    const {name, email, password} = req.body
    try{
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message: "User already exist"})
        }
        const newUser = new User({name, email, password})
        await newUser.save()
        return res.status(200).json({message: "User registered successfully"})
    }
    catch(e){
        res.status(500).json({message: "Server error"})
    }
}