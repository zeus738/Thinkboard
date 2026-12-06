import Note from "../models/Note.js";
export async function getAllnotes(req, res) {
    try {
        const notes = await Note.find().sort({createdAt : -1});//newest first
        res.status(200).json(notes);
    }
    //returns an empty array
    catch (error) {
        console.log("Error Finding Notes", error);
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export async function createNotes(req, res) {
    try {
        const { title, content } = req.body;
        const note = new Note({ title, content });
        const SavedNote = await note.save()
        res.status(201).json(SavedNote)
    } catch (error) {
        console.log("Error in CreateNote Controller", error);
        res.status(500).json({ message: "Internal Server Error" });

    }
}

export async function updatenotes(req, res) {
    try {
        const { title, content } = req.body;
        //if we pass only the content and no title then title remain's same just the content changes
        const newNote = await Note.findByIdAndUpdate(req.params.id, { title, content },{new:true});
        if (!newNote) {
            //works only with the typo in the id..if the length of the id is tampered then 500 is shown
           return res.status(404).json({"message" : "Note Not Found"})
        }else{
            res.status(200).json([{ "message": "Note Updated Suessfully"}, newNote]);
        }
    } catch (error) {
        console.log("Error in UpdateNote Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function deletenotes(req, res) {
    try{
        const deletenote = await Note.findByIdAndDelete(req.params.id);
        if(!deletenote){
            return res.status(404).json({"message" : "Note Not Found"})
        }else{
            res.status(200).json({ "message": "Note Deleted Suessfully"})
        }
    }catch(error){
        console.log("Error in DeleteNote Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function getNotesByid(req,res){
    try{
        const findNote = await Note.findById(req.params.id);
        if(!findNote){
            return res.status(404).json({"message" : "Note Not Found"})
        }else{
            res.status(200).json(findNote)
        }
    }catch(error){
        console.log("Error in DeleteNote Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}