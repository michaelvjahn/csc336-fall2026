import express from "express";
import "dotenv/config";
import { MongoClient } from "mongodb";

//The app being hosted on render
const app = express();
app.use(express.static("public"));

//The MongoDB Project
let client = new MongoClient(process.env.MONGODB_URI);
//Connects to MongoDB
await client.connect();

//Gets specifically the gameDB cluster from the MongoDB Client
let database = client.db("gameDB");

//Gets the 3 score databases in the gameDB cluster
let hardScores = database.collection("hardScores");
let mediumScores = database.collection("mediumScores");
let easyScores = database.collection("easyScores");
let dbs={"easy":easyScores,"medium":mediumScores,"hard":hardScores};

//Route that adds a players score to the MongoDB, gives it the name, score, and category, and puts it in the database based on its difficulty
app.get("/add/:name/:score/:difficulty/:category", async (req, res) => {
    let name = req.params.name;
    let score = req.params.score;
    let difficulty = req.params.difficulty
    let category = req.params.category

    let document = {
        name: name,
        score: score,
        category:category
    }

    let result=  await dbs[difficulty].insertOne(document);
    res.json({ id: result.insertedId });
});

//Gets the leaders in a specific difficulty, returns a sorted array
app.get("/leaders/:difficulty", async (req,res) =>{
    
    let difficulty = req.params.difficulty
    
    let newLeaders = dbs[difficulty].find().sort({score:-1})
    
    newLeaders = await newLeaders.toArray()
    console.log(newLeaders)

    res.json({leaders:newLeaders})
})

console.log(" Server hosted on http://localhost:3000/")

app.listen(3000);