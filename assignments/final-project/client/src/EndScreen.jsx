import { useNavigate } from 'react-router';

function EndScreen(win,enemy){
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/');
    };
    let text = ""
    let text2 = ""
    if (win){
        text = ("Congratulations, you defeated the enemy!")
        text2 = "If you would like to play again, click here"
    }
    else{
        text = ("Sorry, you couldn't defeat the enemy.")
        text2 = "If you would like to try again, click here:"
    }

    return(
        <>
            <div>
                <h1>{text}</h1>
                <h2>{text2}</h2>
                <button onClick={handleClick}></button>
            </div>
        </>
    )
}
export default EndScreen