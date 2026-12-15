import { useState, useEffect, useRef, StrictMode } from 'react'
import {Routes,Route} from 'react-router'
import './App.css'
import HomePage from './homePage.jsx'
import Game from './Game.jsx'
import EndScreen from './EndScreen.jsx'


//The component for app
function App() {
  return (
    <>
      <Routes>
        <Route path ="/slime" element = {<Game enemy ="Slime"/>}></Route>
        <Route path ="/wizard" element = {<Game enemy ="Wizard"/>}></Route>
        <Route path ="/goblin" element = {<Game enemy ="Goblin"/>}></Route>
        <Route path ="/" element = {<HomePage />}></Route>
        <Route path = "/loss" element ={<EndScreen win = {false}/>}/>
        <Route path = "/win" element ={<EndScreen win = {true}/>}/>
      </Routes>
    </>

  )
}
export default App
