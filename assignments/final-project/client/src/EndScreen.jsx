import { useNavigate } from 'react-router';

import './EndScreen.css'

function EndScreen(win){
    win = win.win
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/');
    };
    let text = ""
    let text2 = ""
    function changeText(){
        if (win==true){
            text = ("Congratulations, you defeated the enemy!")
            text2 = "If you would like to play again, click here"
        }
        else{
            text = ("Sorry, you couldn't defeat the enemy.")
            text2 = "If you would like to try again, click here:"
        }
    }

    return(
        <>
            {changeText()}
            <div>
                <h1>{text}</h1>
                <h2>{text2}</h2>
                <button onClick={handleClick} className = "againButton">Play Again</button>
            </div>
        </>
    )
}
export default EndScreen