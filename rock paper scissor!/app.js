const user = document.getElementById("user")
const button = document.querySelectorAll("button")
let computerChoice = document.getElementById("computer");

let userChoice
let comp


button.forEach(choices => choices.addEventListener("click", (e) => {
    userChoice = e.target.id
    user.innerHTML = userChoice

    playGame(userChoice)
}))

const draw = () => {
    console.log("match is draw")
}


const playGame = (userChoice) => {
    // console.log(userChoice)
    comp = getComp()
    computerChoice.innerHTML =comp

    if(userChoice === computerChoice) {
        draw()
    }


}

const getComp = () => {
    const options = ["rock","paper","scissor"]
    const randomIdx = Math.floor(Math.random() * 3 )

    return options[randomIdx]

}   


