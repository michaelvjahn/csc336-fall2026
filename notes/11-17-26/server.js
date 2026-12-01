import express from "express"

const app = express();
const port = 3000;

//Serve everything in the public folder (index.html, script.js)
app.use(express.static("/public"))
app.use(express.json())

app.listen(3000);