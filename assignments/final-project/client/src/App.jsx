import { useState, useEffect, useRef, StrictMode } from 'react'
import p5 from 'p5'
import './App.css'
import Attacks from './Attacks.jsx'


import encounterBG from './assets/EncounterPlainsBackground.png';

//List of the enemies added to enemies, if not in get enemy calls to the server and if it is get enemy gets from enemies
let enemiesIn = []
//List of possible enemies
let enemies = []
//The current Enemy the player is fighting
let currentEnemy = null


//Enemy class, used for displaying and tracking their stats
class Enemy{
  constructor(name,health,attacks){
    this.name = name;
    this.health = health;
    this.attacks = attacks;
    this.currentHealth = health;
    this.sprites={
      Default:('./images/'+name+'Sprite.png'),
      Attack1:('./images/'+name+attacks[0].name+'Sprite.png'),
      Attack2:('./images/'+name+attacks[1].name+'Sprite.png'),
      Attack3:('./images/'+name+attacks[2].name+'Sprite.png'),
      Attack4:('./images/'+name+attacks[3].name+'Sprite.png')
      
    };
    console.log(this.sprites.Attack3)
  }

  //Sets the enemies current health to its max health
  setHealth(self){
    this.currentHealth=health
  }

  //Handles the enemy taking damage
  takeDamage(self,amount) {
    if (this.currentHealth-amount>0){
      this.currentHealth = this.currentHealth-amount
    }
    else{
      this.currentHealth=0
      currentEnemy=null
      this.setHealth()
    }
  }

}


//The player class
class Player{
  constructor(name,attacks){
      this.name = name
      this.attacks = attacks
      this.health = 100
      this.sprites = {
        Default:('./images/SpriteBack.png'),
        Attack1:('./images/Sprite'+attacks[0].name+'.png'),
        Attack2:('./images/Sprite'+attacks[1].name+'.png'),
        Attack3:('./images/Sprite'+attacks[2].name+'.png'),
        Attack4:('./images/Sprite'+attacks[3].name+'.png')
      }
  }

  takeDamage(self,amount) {
    if (this.health-amount>0){
      this.health = this.health-amount
    }
    else{
      this.health=0
    }
  }
}

let player = new Player("Michael",[ah("Slice",25),ah("Burn",10),ah("Slingshot",25),ah("Punch",15)])

async function getEnemy(name){
    if (enemiesIn.includes(name)){
      enemies.forEach((e)=>{
        if (e.name ==name){
          return e
        }
      })
    }
    else{
      let enemy = await fetch(("/enemy/"+name));
      enemy = await enemy.json()
      const newEnemy = new Enemy(enemy.name,enemy.health,enemy.attacks)
      enemies.push(newEnemy)
      enemiesIn.push(name)
      return newEnemy;
    }
    
}

async function newEnemy(name){
    let newEnemy = await getEnemy(name)
    currentEnemy=newEnemy
}

function ah(name,damage){
    return {name:name,damage:damage}
}

function App() {

  const containerRef = useRef(null);
  const [currentAttack,setCurrentAttack] = useState(null);
  const [enemyAttack,setEnemyAttack] = useState(null)


  useEffect(()=>{
    
    if (currentAttack==null){
      player.currentSprite = player.sprites.Default
    } 
    else{
      player.currentSprite = player.sprites["Attack"+String(currentAttack)]
      
      currentEnemy.takeDamage(player.attacks[currentAttack].damage)
      const timer = setTimeout(() => { setCurrentAttack(null);setEnemyAttack(Math.floor(Math.random() * 4)+1)}, 1000);
      return () => clearTimeout(timer);      
    }
    console.log(player.currentHealth)
  },[currentAttack]);

  useEffect(()=>{
    if (enemyAttack && currentEnemy){
      currentEnemy.currentSprite=currentEnemy.sprites[("Attack"+String(enemyAttack))]
      player.takeDamage(currentEnemy.attacks[enemyAttack].damage)
      const timer = setTimeout(() => {setEnemyAttack(null)}, 1000);
      return () => clearTimeout(timer);      
    }
    else{
      if (currentEnemy!=null){
        currentEnemy.currentSprite=currentEnemy.sprites.Default
      }
      
    }
    if (currentEnemy!=null){
      console.log(currentEnemy.currentHealth)
    }
  },[enemyAttack]);

  
  
  useEffect(() => {
    const sketch = (p) => {
      let bg;

      p.setup = async () => {
        p.createCanvas(600, 600);
        bg = await p.loadImage(encounterBG);
        await newEnemy("Goblin")
        enemies.forEach(async (e)=>{
          console.log(e.sprites.Default)
          e.sprites.Default = await p.loadImage(e.sprites.Default)
          console.log(e.sprites.Attack1)
          e.sprites.Attack1 = await p.loadImage(e.sprites.Attack1)
          console.log(e.sprites.Attack2)
          e.sprites.Attack2 = await p.loadImage(e.sprites.Attack2)
          console.log(e.sprites.Attack3)
          e.sprites.Attack3 = await p.loadImage(e.sprites.Attack3)
          console.log(e.sprites.Attack4)
          e.sprites.Attack4 = await p.loadImage(e.sprites.Attack4)
          e.currentSprite = e.sprites.Default
        })
        player.sprites.Default = await p.loadImage(player.sprites.Default)
        player.sprites.Attack1 = await p.loadImage(player.sprites.Attack1)
        player.sprites.Attack2 = await p.loadImage(player.sprites.Attack2)
        player.sprites.Attack3 = await p.loadImage(player.sprites.Attack3)
        player.sprites.Attack4 = await p.loadImage(player.sprites.Attack4)
        player.currentSprite = player.sprites.Default
      };

      p.draw = () => {
        if (bg){
          p.background(bg);
        }
        p.image(currentEnemy.currentSprite,100,100,150,150)
        
        p.image(player.currentSprite, 400, 400, 150, 150)
        
      };
    };
    const p5Instance = new p5(sketch,containerRef.current);

    // Cleanup function to prevent duplicate canvases in React Strict Mode
    return () => {
      p5Instance.remove();
    };
  },[]);

  return (
    <>
      <body>
        <div>
          <h1>Goblin Fight</h1>
        </div>
        <div ref={containerRef} />
        <Attacks attacks = {player.attacks} onPress = {setCurrentAttack}/>
      </body>
    </>

  )
}
export default App
