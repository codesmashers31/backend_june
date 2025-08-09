import mongoose from "mongoose";


const user_datas = new mongoose.Schema({

name:{type:String,required:true},
age:{type:Number,required:true},
password:{type:String,required:true}



})

const userdatanew = mongoose.model('userdatanew',user_datas);


export default userdatanew;