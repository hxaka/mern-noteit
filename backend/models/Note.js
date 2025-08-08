import mongoose from "mongoose";

// 1 - create schema
// 2 - model based off that schema

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
},
    { timestamps: true }// This will add createdAt and updatedAt with this property.
);

const Note = mongoose.model("Note", noteSchema) // creates a note model based of the above schema.

export default Note;