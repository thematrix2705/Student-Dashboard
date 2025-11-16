import mongoose from "mongoose";

export async function connnectMongoDb(url) {
    return mongoose.connect(url);
}