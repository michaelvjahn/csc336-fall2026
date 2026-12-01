import express from "express";
import "dotenv/config";
import { MongoClient } from "mongodb";

const app = express();
app.use(express.static("public"));

let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();

let database = client.db("gameDB");

let hardScores = database.collection("hardScores");
let mediumScores = database.collection("mediumScores");
let easyScores = database.collection("easyScores");
let dbs={"easy":easyScores,"medium":mediumScores,"hard":hardScores};

app.get("/test/:id", (req, res) => {
    console.log("test: " + req.params.id);
    console.log(Number(req.query.foo));

    let data = {test:"Mike (from the server)"};
    res.json(data);
});


app.get("/add/:name/:score/:difficulty/:category", async (req, res) => {
    let name = req.params.name;
    let score = req.params.score;
    let difficulty = req.params.difficulty
    let category = req.params.category

    console.log(`${name}: ${score}`);

    let document = {
        name: name,
        score: score,
        category:category
    }

    let result=  await dbs[difficulty].insertOne(document);
   

    res.json({ id: result.insertedId });
});

app.get("/leaders/:difficulty", async (req,res) =>{
    
    let difficulty = req.params.difficulty
    
    let newLeaders = dbs[difficulty].find().sort({score:-1})
    
    newLeaders = await newLeaders.toArray()
    console.log(newLeaders)

    res.json({leaders:newLeaders})
})



app.listen(3000);