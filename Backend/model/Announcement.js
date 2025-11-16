import mongoose from "mongoose";

const announceSchema = mongoose.Schema({
    Announcement: String,
});

const Announcement = mongoose.model("Announcement", announceSchema);

export default Announcement;