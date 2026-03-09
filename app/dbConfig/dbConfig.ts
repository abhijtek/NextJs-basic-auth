import mongoose from "mongoose";

export default async function connect(){
    try {
        await mongoose.connect(process.env.MONGO_URI!) // ! says to ts that i will take care of this var , you dont bother
        const connection = mongoose.connection;

        connection.on("connected",()=>{
            console.log("MongoDb Connected")
        })
        connection.on("error",(err)=>{
            console.log("could not connect to db-1:",err);
            process.exit();
        })
    } catch (err) {
        console.log("could not connect to db-2:",err);
    }
}