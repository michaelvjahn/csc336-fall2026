let questionsDiv = document.querySelector("#questionsDiv");
let questionTitle = document.querySelector("#questionTitle");
let answersDiv = document.querySelector("#answersDiv");
let questionsButton = document.querySelector("#questionsButton");

let categorySelect = document.querySelector("#categorySelect");
let difficultySelect = document.querySelector("#difficultySelect");
let resultsOutput= document.querySelector("#resultsOutput")
let questionOutput= document.querySelector("#questionOutput")

let hardDiv = document.querySelector("#hardDiv")
let mediumDiv = document.querySelector("#mediumDiv")
let easyDiv = document.querySelector("#easyDiv")

let questions = []
let difficulty
let category

let amountRight = 0


//Puts the Question and the 4 Buttons for its answers on the Front End
function renderQuestion(){
    questionTitle.innerHTML=questions[0].question
    //Creates an array of the 4 possible answers
    let answers = questions[0].incorrect_answers
    answers.push(questions[0].correct_answer)

    //Adds the 4 buttons
    answersDiv.replaceChildren()
    for (let i = 0; i <4;i++){
        let answerButton = document.createElement("button")
        ///picks a random answer to make the value of the button
        let chosen = Math.floor(Math.random()*answers.length)
        answerButton.innerHTML=answers[chosen]
        answerButton.classList.add("answerButton")
        let temp = []
        for (let j = 0; j<answers.length;j++){
            if (j!=chosen){
                temp.push(answers[j])
            }
        }
        answers = temp
        //Handles what happens when you click on the button
        answerButton.addEventListener("click",(e)=>{

            if (questions[0].correct_answer == answerButton.innerHTML){
                console.log("correct")
                amountRight+=1
            }
            else{
                console.log("incorrect")
            }
            if (questions.length-1>0){
                questions.shift()
                renderQuestion()
                questionOutput.innerHTML=("Question "+String(10-questions.length+1)+" of 10")
                
            }
            //Handles the game being done with questions
            else{
                questions=[]
                answersDiv.replaceChildren()
                questionTitle.innerHTML=""
                let userNameInput = document.createElement("input")
                userNameInput.type = "text"
                userNameInput.id = "userNameInput"
                answersDiv.appendChild(userNameInput)
                let submitButton = document.createElement("button")
                submitButton.innerHTML="Submit Score"
                //Handles what happens when you press submit
                submitButton.addEventListener("click",async (event)=>{
                    if (userNameInput.value != "" && userNameInput.value!=null){
                        await fetch("/add/"+userNameInput.value+"/"+String(amountRight)+"/"+difficulty+"/"+category)
                        answersDiv.replaceChildren()
                        setupLeaderboard()
                    }
                })
                answersDiv.appendChild(submitButton)
            }
            resultsOutput.innerHTML=("Your Score: "+String(amountRight)+"/10")
            
        })
        answersDiv.appendChild(answerButton)
    }
}


//Gets the 10 questions from the api
async function getQuestions(){
    //Gets the response from the API
    let response
    if (categorySelect.value != "all"){
        response = await fetch("https://opentdb.com/api.php?amount=10&category="+categorySelect.value+"&difficulty="+difficultySelect.value+"&type=multiple");
    }
    else{
        response = await fetch("https://opentdb.com/api.php?amount=10&difficulty="+difficultySelect.value+"&type=multiple")
    }

    questions = await response.json()
    questions=questions.results
    console.log(questions)
    //Sets the category and difficulty that is submitted with score
    difficulty= difficultySelect.value
    category = categorySelect.value
    resultsOutput.innerHTML=("Your Score: "+String(amountRight)+"/10")
    questionOutput.innerHTML=("Question 1 of 10")
    renderQuestion()
}

//Gets the leaders in a specific difficulty from mongo
async function getLeaders(difficulty){
    let leaders = await fetch("/leaders/"+difficulty)
    leaders = await leaders.json()
    leaders = leaders.leaders
    return leaders
}

//Renders a list of leaders on a certain div
function renderLeaders(leaders,div){
    div.replaceChildren()
    ran = 0
    while (leaders.length>0 && ran <5){
        let leaderOutput = document.createElement("h3")
        leaderOutput.innerHTML = (String(ran+1)+". " +leaders[0].name+": "+String(leaders[0].score))
        leaders.shift()
        div.append(leaderOutput)
        ran+=1
    }
}


async function setupLeaderboard(){
    //Gets the leaders in the three difficultys from mongodb
    renderLeaders(await getLeaders("easy"),easyDiv)
    renderLeaders(await getLeaders("medium"),mediumDiv)
    renderLeaders(await getLeaders("hard"),hardDiv)
}

setupLeaderboard()
