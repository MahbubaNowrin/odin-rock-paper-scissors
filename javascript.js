 //1.Rock,Paper, and Scissors variable select
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");

 // 2.Computer choice
function getComputerChoice(){
    let randomNumber = Math.random();

    if (randomNumber < 1/3){
        return "rock";
    }else if (randomNumber < 2/3){
        return "paper";
    }else {
        return "scissors";
    }
}

 //3.Score variables and divs select
 let humanScore = 0;
 let computerScore = 0;

 const results = document.querySelector("#results");
 const score = document.querySelector("#score");
 const endMessage = document.querySelector("#endMessage");

//4. Play one round
function playRound (humanChoice){

    const computerChoice = getComputerChoice();
     
    if (humanChoice === "rock" && computerChoice === "scissors"){
        results.textContent = "You win! You choose rock but Computer choose scissors."
        humanScore++;
    }
    else if (humanChoice === "paper" && computerChoice === "rock"){
        results.textContent = "You win! You choose paper but Computer choose rock.";
        humanScore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "paper"){
        results.textContent = "You win! You choose scissors but Computer choose paper.";
        humanScore++;
    }
    
    else if (computerChoice === "rock" && humanChoice === "scissors"){
        results.textContent = "You lose! Computer choose rock but you choose scissors.";
        computerScore++;
    }
    else if (computerChoice === "paper" && humanChoice === "rock"){
        results.textContent = "You lose! Computer choose paper but you choose rock.";
        computerScore++;
    } 
    else if (computerChoice === "scissors" && humanChoice === "paper"){
        results.textContent = "You lose! Computer choose scissors but you choose paper.";
        computerScore++;
    }
    else {
        results.textContent = `It's a draw! Both choose ${humanChoice}.`;
    }

    score.textContent = `Your Score : ${humanScore} | Computer Score : ${computerScore}`;
    if (humanScore === 5){
        results.textContent = "Congratulations! You win the game!";
    }
    else if (computerScore === 5){
        results.textContent = "Game Over! Computer wins the game!";
    }
    if (humanScore === 5 || computerScore === 5){   
        rock.disabled = true;
        paper.disabled = true;
        scissors.disabled = true;

        endMessage.hidden = false;
        endMessage.textContent = "Thanks for Playing! Whether you won or lost, remember that every game is a new chance to try again.Keep smiling, keep learning, and never stop believing in yourself. You're doing great!";

    }

}

 // 5.Event listener
 rock.addEventListener( "click", ()=> {
    playRound("rock");
});
paper.addEventListener( "click",()=> {
    playRound("paper");
});
scissors.addEventListener( "click", ()=> {
    playRound("scissors");
})
