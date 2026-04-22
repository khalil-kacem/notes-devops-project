const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let notes = [];

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const newNote = {
    id: Date.now(),
    text: req.body.text
  };
  notes.push(newNote);
  res.json(newNote);
});

app.delete("/notes/:id", (req, res) => {
  notes = notes.filter(note => note.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.get("/", (req,res)=>{
  res.send("Notes API Running");
});

app.get("/metrics",(req,res)=>{
  res.send("notes_total " + notes.length);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
