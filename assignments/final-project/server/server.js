import express from "express";
import "dotenv/config";
import { MongoClient } from "mongodb";

const app = express();

app.use(express.static("public"));

//The MongoDB Project
let client = new MongoClient(process.env.MONGODB_URI);
//Connects to MongoDB
await client.connect();

//Gets specifically the gameDB cluster from the MongoDB Client
const database = client.db("goblinFightDB");
const enemies = database.collection("Enemies")

//Gets an emey with a given name from the mongodb
app.get("/enemy/:name", async (req,res) =>{
    let enemy = await enemies.findOne({name:req.params.name})
    
    res.json(enemy)
})

//Helps the router
app.get("/{*splat}", (req, res) => {
    res.sendFile("index.html", { root: "public" });
});

console.log("Server running on: http://localhost:3000/")

app.listen(3000)