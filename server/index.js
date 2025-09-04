//loads Packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//Create express APP
const app = express();
app.use(express.json());
app.use(cors());

//Database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
    .then(() => console.log("BIT MongoDB connected"))
    .catch(err => console.log("connection Error:", err));

//Model+schema
const Person = mongoose.model("Person", new mongoose.Schema({ name: String, age: Number }), "students",{versionkey:false});

//Read Route
app.get("/", async (_req, res) => {
    try {
        const people = await Person.find().sort({ name: 1 });
        res.json(people);

    } catch {
        res.status(500).json({ error: e.error });
    }
});
//CREATE Route
app.post("/", async (req, res) => {
    try {
        const people = await Person.create(
            {
                name: req.body.name,
                age: Number(req.body.age)
            });
        res.status(201).json(people);
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
});
app.put("/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
      },
      { new: true } // return updated doc
    );

    if (!updated) return res.status(404).json({ error: "Not found" });

    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
      
//Delete Routes
app.delete("/:id",async(req,res)=>{
    try{
        const deleted = await Person.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(404).json({error:"Not Found"});
        res.json({ok: true});
    } catch{
        res.status(400).json({error: e.message});
    }
})
//Start Server
app.listen(4000, () => console.log("server in running in http://localhost:4000"))