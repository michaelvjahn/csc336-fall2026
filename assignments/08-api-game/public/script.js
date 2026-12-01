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

function renderQuestion(){
    questionTitle.innerHTML=questions[0].question
    let answers = questions[0].incorrect_answers
    answers.push(questions[0].correct_answer)
    answersDiv.replaceChildren()
    for (let i = 0; i <4;i++){
        let answerButton = document.createElement("button")
        let chosen = Math.floor(Math.random()*answers.length)
        answerButton.innerHTML=answers[chosen]
        let temp = []
        for (let j = 0; j<answers.length;j++){
            if (j!=chosen){
                temp.push(answers[j])
            }
        }
        answers = temp
        answerButton.addEventListener("click",(e)=>{

            if (questions[0].correct_answer == answerButton.innerHTML){
                console.log("correct")
                amountRight+=1
            }
            else{
                console.log("incorrect")
            }
            if (questions.length-1>0){
                let temp2 = []
                for (let j = 1; j<questions.length;j++){
                    temp2.push(questions[j])
                }
                questions = temp2
                renderQuestion()
                
            }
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
            questionOutput.innerHTML=("Question "+String(10-questions.length)+" of 10")
        })
        answersDiv.appendChild(answerButton)
    }
}

async function getQuestions(){
    let response
    if (categorySelect.value != "all"){
        response = await fetch("https://opentdb.com/api.php?amount=2&category="+categorySelect.value+"&difficulty="+difficultySelect.value+"&type=multiple");
    }
    else{
        response = await fetch("https://opentdb.com/api.php?amount=2&difficulty="+difficultySelect.value+"&type=multiple")
    }
    let test = await response.json()
    questions=test.results
    console.log(test.results[0])
    difficulty= difficultySelect.value
    category = categorySelect.value
    currentQuestion=questions[0]
    resultsOutput.innerHTML=("Your Score: "+String(amountRight)+"/10")
    questionOutput.innerHTML=("Question 1 of 10")
    renderQuestion()
}

async function setupLeaderboard(){
    let easyLeaders = await fetch("/leaders/easy")
    easyLeaders=await easyLeaders.json()
    easyLeaders=easyLeaders.leaders
    let mediumLeaders = await fetch("/leaders/medium")
    mediumLeaders=await mediumLeaders.json()
    mediumLeaders=mediumLeaders.leaders
    let hardLeaders = await fetch("/leaders/hard")
    hardLeaders=await hardLeaders.json()
    hardLeaders=hardLeaders.leaders
    
    
    if (easyLeaders.length>0){
        easyDiv.replaceChildren()
        let leaderOutput = document.createElement("h3")
        leaderOutput.innerHTML = (easyLeaders[0].name+": "+String(easyLeaders[0].score))
        easyDiv.append(leaderOutput)
    }
    if (mediumLeaders.length>0){
        mediumDiv.replaceChildren()
        let leaderOutput = document.createElement("h3")
        leaderOutput.innerHTML = (mediumLeaders[0].name+": "+String(mediumLeaders[0].score))
        mediumDiv.append(leaderOutput)
    }
    if (hardLeaders.length>0){
        hardDiv.replaceChildren()
        let leaderOutput = document.createElement("h3")
        leaderOutput.innerHTML = (hardLeaders[0].name+": "+String(hardLeaders[0].score))
        hardDiv.append(leaderOutput)
    }

}

setupLeaderboard()
