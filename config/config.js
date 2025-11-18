import mongoose from "mongoose";

const dbConnection = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Mongodb Connected Succesfull");
  });
  try {
    await mongoose.connect(`${process.env.MONGO_DB}`);
  } catch (error) {
    console.error("Database connection failed", error);
  }
};
export default dbConnection;
