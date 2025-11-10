//DOM Manipulation
//document.querySelector(".message").textContent = "Let's play our game"
let secretNumber = Math.trunc(Math.random() * 20) + 1
console.log((secretNumber));
let score = 20;
let highScore = 0;

const displayMessage = (message) => {
    document.querySelector(".message").textContent = message
}
document.querySelector(".btn-check").addEventListener("click", function(){
    const guess = Number(document.querySelector("#guess").value)
    console.log(guess, typeof(guess));


   
    //No number entered
    if(!guess){
        displayMessage("Enter a Valid Number")
    }
    // When a player guessed correctly
    else if(guess === secretNumber){
        displayMessage("You Guessed Correctly")
        document.querySelector(".number").textContent = secretNumber;
        document.querySelector("body").style.backgroundColor = "pink"
        console.log(secretNumber);


        if (score > highScore) {
            highScore = score
            document.querySelector(".highscore").textContent = highScore
        }
    }else if (guess !== secretNumber) {
            if (score > 1) {
         displayMessage(guess > secretNumber ? "Your guess is too high": "Your guess is too low")
       score--
       document.querySelector(".score").textContent = score
        }else {
            displayMessage("Sorry, you lost the game")
            document.querySelector(".score").textContent = 0
        }
    }
})