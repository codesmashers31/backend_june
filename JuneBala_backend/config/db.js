import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const connectDb = async ()=>{

    try{
    
        
     await mongoose.connect(process.env.MONGO_URI)

    console.log('Server db connection done')
    }catch(error){
        console.log('Server is not connected',error);
        
    }
    
}


export default connectDb;
