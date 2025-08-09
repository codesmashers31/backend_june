
import bcrypt from "bcryptjs";
import userdatanew from '../model/userModle.js'

export const addUser = async(req,res)=> {
console.log('connected conter',req);
try{
const {name,age,password} = req.body;

const salt = await bcrypt.genSalt(10)

const hashedpassword = await bcrypt.hash(password,salt);


const newadd = new userdatanew({name,age,password:hashedpassword})

await newadd.save();

res.status(201).json({message:"User Succfully register",data:newadd}



);

}catch(error){
 console.log("error",error.message);
 
}


}