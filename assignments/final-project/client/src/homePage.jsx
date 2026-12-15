import { useNavigate } from 'react-router';
import './homePage.css'


function HomePage() {
  const navigate = useNavigate();

   const handleWizard = () => {
    navigate('/wizard');
  };
  const handleGoblin = () => {
    navigate('/goblin');
  };
  const handleSlime = () => {
    navigate('/slime');
  };

  return (
    <>
      <body className='body'>
        <div id = "header">
          <h1>Welcome to Goblin Fight</h1>
          <h2>Please select which enemy you would like to battle</h2>
        </div>
        <div id = 'selectDiv'>
          <div id = 'wizardSelect' className = 'enemySelect'>
            <img className='enemyImg' src="./images/WizardSprite.png" alt="" />
            <button onClick={handleWizard} className='enemyButton'>Battle the Wizard</button>
          </div>

          <div id = 'goblinSelect' className = 'enemySelect'>
            <img className='enemyImg' src="./images/GoblinSprite.png" alt="" />
            <button onClick={handleGoblin} className='enemyButton'>Battle the Goblin</button>
          </div>

          <div id = 'slimeSelect' className = 'enemySelect'>
            <img className='enemyImg' src="./images/SlimeSprite.png" alt="" />
            <button onClick={handleSlime} className='enemyButton'>Battle the Slime</button>
          </div>
        </div>
      </body>
    </>
  );
}
export default HomePage