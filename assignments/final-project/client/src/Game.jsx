import { useState, useEffect, useRef, StrictMode } from 'react'
import { useNavigate } from 'react-router';
import Attacks from './Attacks.jsx'
import p5 from 'p5'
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
    console.log('./images/'+name+'Sprite.png')
    this.sprites={
      Default:('./images/'+name+'Sprite.png'),
      Attack1:('./images/'+name+attacks[0].name+'Sprite.png'),
      Attack2:('./images/'+name+attacks[1].name+'Sprite.png'),
      Attack3:('./images/'+name+attacks[2].name+'Sprite.png'),
      Attack4:('./images/'+name+attacks[3].name+'Sprite.png')
    };
    this.dead = false
  }
  //Handles the enemy taking damage
  takeDamage(amount) {
    if (this.currentHealth-amount>0){
      this.currentHealth = this.currentHealth-amount
    }
    else{
      this.currentHealth=0
      this.dead = true
      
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
      this.dead = false
  }

  //Handles the player taking damage
  takeDamage(amount) {
    if (this.health-amount>0){
      this.health = this.health-amount
    }
    else{
      this.health=0
      this.dead = true
    }
  }
}

//Creates the player
let player = new Player("Michael",[ah("Slice",25),ah("Burn",10),ah("Slingshot",25),ah("Punch",15)])


//Makes a call to the server to get the requested enemy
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

//Changes the current enemy to a new one
async function newEnemy(name){
    let newEnemy = await getEnemy(name)
    currentEnemy=newEnemy
}

//Helper function for creating the player and enemies attacks
function ah(name,damage){
    return {name:name,damage:damage}
}


//The main function for the game component
function Game(enemy) {
   //ref for the p5 sketch
  const containerRef = useRef(null);

  //Manages the current attack the player is doing, null if not attacking
  const [currentAttack,setCurrentAttack] = useState(null);
  //Manages the current attack the enemy is doing, null if not attacking
  const [enemyAttack,setEnemyAttack] = useState(null)

  //A function to navigate between routes
  const navigate = useNavigate();

  //A function that handles what happens when the player wins
  const handleWin = () => {
    navigate('/win');
  };
  //A function that handles what happens when the player loses
  const handleLoss = () => {
    navigate('/loss');
  };


  //An effect that runs if the players attack changes
  useEffect(()=>{
    //Makes sure this wont run if the enemy is attacking
    if (enemyAttack!=null)return;

    //Handles what happens if the current attack is null
    if (currentAttack==null){
        //changes the players sprite to the default
        player.currentSprite = player.sprites.Default
        //checks to see if current enemy is defined
        if (currentEnemy!=null){
            //checks if the current enemy is dead
            if (currentEnemy.dead==true){
                //If it is, the player wins
                handleWin()
            }
            else{
                //If it isn't the enemy attacks back, picking a random attack out of 4 
                setEnemyAttack(Math.floor(Math.random() * 3)+1)
            }
            
        }
    }
    //If the current attack is not null
    else{
      //changes the players sprite to that of their attack
      player.currentSprite = player.sprites["Attack"+String(currentAttack)]
      //Changes the enemies health based on the damage of the attack
      currentEnemy.takeDamage(player.attacks[currentAttack].damage)
      //Sets a timer, at the end of the timer it sets the players current attack to null; 
      //This doesn't cause an inifinite loop because this only runs if currentAttack isn't null
      const timer = setTimeout(() => { setCurrentAttack(null);}, 1000);
      //Stops the timer
      return () => clearTimeout(timer);      
    }
  //Runs again only if currentAttack is changed
  },[currentAttack]);

  //An effect that runs if enemy attack is changed
  useEffect(()=>{
    //ends if currentEnemy isn't defined
    if (currentEnemy==null)return;
    //ends if the currentEnemy is defeated
    if (currentEnemy.dead==true) return;
    //Checks if enemy attack is null
    if (enemyAttack){
      //If it isn't changes the enemies sprite based on its attack
      currentEnemy.currentSprite=currentEnemy.sprites[("Attack"+String(enemyAttack))]
      //Damages the player according to the enemies attacks damage
      player.takeDamage(currentEnemy.attacks[enemyAttack].damage)
      //Sets a timer, at the end of it changes the enemy attack to null
      const timer = setTimeout(() => {setEnemyAttack(null)}, 1000);
      //Stops the timer
      return () => clearTimeout(timer);      
    }
    //if the enemyAttack is null
    else{
      //Changes the enemies sprite to the default
      currentEnemy.currentSprite=currentEnemy.sprites.Default
      //Checks if the player is dead
      if (player.dead == true){
        //If the player is dead, they lose
        handleLoss()
      }
    }
  //Run only if enemyAttack Changes
  },[enemyAttack]);

  
  //Runs just once when the game is first called
  useEffect(() => {
    //creates the p5 skectch
    const sketch = (p) => {
      //Creates the variable for the background
      let bg;

      //The p5 setup function, runs just once when the game starts
      p.setup = async () => {
        //Creates the p5 canvas
        p.createCanvas(600, 600);
        //Loads the background as an image
        bg = await p.loadImage(encounterBG);
        //sets the current enemy to the one set by the Game(enemy) call
        await newEnemy(enemy.enemy)

        //makes sure the player is alive
        player.dead = false
        //sets the players health to full
        player.health =100

        //For each enemy in the list of enemies, converts the path of their image into images, and sets the current sprite to the default one
        enemies.forEach(async (e)=>{
          e.sprites.Default = await p.loadImage(e.sprites.Default)
          e.sprites.Attack1 = await p.loadImage(e.sprites.Attack1)
          e.sprites.Attack2 = await p.loadImage(e.sprites.Attack2)
          e.sprites.Attack3 = await p.loadImage(e.sprites.Attack3)
          e.sprites.Attack4 = await p.loadImage(e.sprites.Attack4)
          e.currentSprite = e.sprites.Default
        })
        //Does the same for the player
        player.sprites.Default = await p.loadImage(player.sprites.Default)
        player.sprites.Attack1 = await p.loadImage(player.sprites.Attack1)
        player.sprites.Attack2 = await p.loadImage(player.sprites.Attack2)
        player.sprites.Attack3 = await p.loadImage(player.sprites.Attack3)
        player.sprites.Attack4 = await p.loadImage(player.sprites.Attack4)
        player.currentSprite = player.sprites.Default
      };

      //Runs constantly
      p.draw = () => {
        //if background has been defined, sets the canvas background to the background
        if (bg){
          p.background(bg);
        }

        //Draws the enemy
        p.image(currentEnemy.currentSprite,100,100,150,150)
        //Draws the player
        p.image(player.currentSprite, 400, 400, 150, 150)

        //Draws the healthbars
        p.fill(255,0,0)
        p.rect(420,375,100,15)
        if (currentEnemy!=null){
            p.rect(120,75,currentEnemy.health,15)
            p.fill(0,255,0)
            p.rect(120,75,currentEnemy.currentHealth,15)
        }
        p.fill(0,255,0)
        p.rect(420,375,player.health,15)
        
        
      };
    };
    //sets p5Instance to the p5 sketch
    const p5Instance = new p5(sketch,containerRef.current);

    // Makes sure their isnt duplicate canvases
    return () => {
      p5Instance.remove();
    };
  },[]);

  //Returns the game component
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
export default Game
