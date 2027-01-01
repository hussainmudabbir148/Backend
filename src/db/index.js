import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
  const connetionInstance=  await mongoose.connect
  (`${process.env.MONGODB_URI}/${DB_NAME}`) 
  
  console.log('\n MongoDB connected !! DB Host: ', 
  connetionInstance.connection.host);

  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit the process with an error code
  }
};
export default connectDB;