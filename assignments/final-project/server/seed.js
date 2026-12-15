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
let database = client.db("goblinFightDB");
let enemies = database.collection("Enemies")

//Attack Helper

function ah(name,damage){
    return {name:name,damage:damage}
}

await enemies.insertMany([
    {name:"Goblin",health:100,attacks:[ah("Bite",25),ah("Slash",25),ah("Boost",0),ah("Club",20)]},
    {name:"Wizard",health:80,attacks:[ah("Fireball",20),ah("Lightning Bolt",20),ah("Ice Blast",20), ah("Hurricane",20)]},
    {name:"Slime",health:50,attacks:[ah("Absorb",25),ah("Slap",10),ah("Flex",0),ah("Slice",25)]}
])

