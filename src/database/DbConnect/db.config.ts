import mongoose from "mongoose";

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_CLUSTER_URI as string);
        console.log("connected to database");
    } catch (error) {
        console.log("error connecting to database", error);
    }
}

export default dbConnect;