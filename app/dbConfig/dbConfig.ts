import mongoose from "mongoose";

export default async function connect(){
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing");
        }

        if (mongoose.connection.readyState >= 1) {
            console.log("MongoDb already connected");
            return;
        }

        await mongoose.connect(process.env.MONGO_URI); // ! says to ts that i will take care of this var , you dont bother
        console.log("MongoDb Connected");
    } catch (err) {
        console.log("could not connect to db:",err);
    }
}
