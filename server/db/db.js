import mongoose from "mongoose";


const connectToMongoDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB connected..")
    }catch(err){
        console.log("DB connection with a error",err.messeage);
    }
}

export default connectToMongoDB;