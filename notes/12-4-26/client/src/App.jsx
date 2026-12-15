import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [foods, setFoods] = useState([])

  useEffect(()=>{
    loadFoods();
  },[])

  async function loadFoods(){
    let response = await fetch("/foods")
    let foods = await response.json();
    setFoods(foods)
  }


  async function buttonClick(e){
    let response = await fetch("/count")
    let c = await response.json();
    setCount(c)
  }

  async function foodsClicked(e){
    let response = await fetch("/foods?meal=breakfast")
    let foods = await response.json();
    console.log(foods)
  }

  


  return (
    <>
      
      <button onClick = {buttonClick}>Click</button>
      {count}
      <ul>
        {
          foods.map((food)=>(
            <li>{food.name}</li>
          ))
        }
      </ul>
      <button onClick={foodsClicked}> Food</button>
    </>
  )
}

export default App
