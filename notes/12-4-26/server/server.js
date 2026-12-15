import express from "express";

const app = express();

app.use(express.static("public"));

let count = 0

let foods = [
    {name: "burrito", meal:"lunch"},
    {name: "ice cream", meal:"dessert"},
    {name: "smoothie", meal:"breakfast"},
    {name: "pancake", meal:"breakfast"},
    {name: "burger", meal:"dinner"},


]

app.get("/count", (req,res)=>{
    console.log("hello")

    count = count +1

    res.json(count);

})

app.get("/foods", (req, res)=>{
    let meal = req.query.meal;
    if (meal!=undefined){
        console.log(meal);
        let matchingFoods= foods.filter((item)=> item.meal == meal);
        res.json(matchingFoods)
    }
    else{
        res.json(foods)
    }
    



})







app.listen(3000);