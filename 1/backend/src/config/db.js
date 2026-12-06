import mongoose from 'mongoose';
export const connectDB = async () => {
    try{
      await mongoose.connect(process.env.MONGO_URI)//adding the connection string directly is not a good pracgtice because if anyone open's this code in the git-hub then they can directly connect to our db. So we use a .env file fot it
      console.log("mongoDb connected sucessfully");
      
    }catch(error){
        console.log("Couldn't connect Db" , error);
        process.exit(1)//exit with failure
    }
}


