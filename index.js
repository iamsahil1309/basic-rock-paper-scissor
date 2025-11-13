const computer = document.getElementById("computer")
const user = document.getElementById("user")
const result = document.getElementById("result")
const choices = document.querySelectorAll("button")

let userChoice 
let computerChoice
let resultDisplay


choices.forEach(choice => choice.addEventListener("click", (e) => {
    userChoice = e.target.id 
    user.innerHTML = userChoice
    
    getComputerChoice()
    getResult()
}))

function getComputerChoice(){
    const randomNumber = Math.floor(Math.random() * 3) + 
1
    // console.log(randomNumber)

    if(randomNumber === 1) {
        computerChoice = "rock"
    }
    if(randomNumber === 2) {
        computerChoice = "paper"
    }
    if(randomNumber === 3) {
        computerChoice = "scissor"
    }

    computer.innerHTML = computerChoice
}

function getResult () {
    if(computerChoice === userChoice) {
        resultDisplay = "Draw"
    }
    
    if (computerChoice === "rock" && userChoice === "paper") {
      resultDisplay = "you win";
    }

    if (computerChoice === "rock" && userChoice === "scissor") {
      resultDisplay = "you loose";
    }
    
    if (computerChoice === "paper" && userChoice === "rock") {
      resultDisplay = "you loose";
    }

    if (computerChoice === "paper" && userChoice === "scissor") {
      resultDisplay = "you win";
    }

    if (computerChoice === "scissor" && userChoice === "paper") {
      resultDisplay = "you loose";
    }

    if (computerChoice === "scissor" && userChoice === "rock") {
      resultDisplay = "you win";
    }

    result.innerHTML = resultDisplay
    
}