import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB successfully connected ! ");

    }

    catch (e) {
        console.error("Error connecting to MONGODB", e)
        process.exit(1); // 1 means failure and 0 means success !
    }
};