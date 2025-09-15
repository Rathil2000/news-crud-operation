import mongoose from "mongoose";

const artworkSchema  = new mongoose.Schema({
    title:{type: String,required:true},
    description: { type: String, required:true},
    price:{type:Number, required:true},
    imageUrl:{ type: String, required: true },
    created_by:{type:mongoose.Schema.ObjectId, ref:"Admin"}
},{timestamps:true});

export default mongoose.model("Artwork", artworkSchema);