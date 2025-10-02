import mongoose from "mongoose";

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGO)
        console.log("DB is connected");
    }catch(e){
        console.log("Database connection error", e);
    }
}

export default connectDB;