let humanScore = 0;
let computerScore = 0;


function getComputerChoice() {
    let output
    let value = Math.random()
    if (value < 0.33){
        output = "scissors"
    }
    else if (value >= 0.33 && value < 0.66) {
        output = "rock"
    }
    else{
        output = "paper"
    }
    return output;
}

function getHumanChoice() {
    let input = prompt("What will you pick?: ", "")
    return input;
}

/*function playRound(humanChoice, computerChoice){
    switch(humanChoice.toLowerCase()){
        case "rock":
            if (computerChoice === "paper") {
                console.log("You lose! Paper beats Rock.");
                computerScore++;
                return;
            } else {
                console.log("You win! Rock beats Scissors.");
                humanScore++;
                return;
            }
        case "paper":
            if (computerChoice === "rock") {
                console.log("You Win! Paper beats Rock");
                humanScore++;
                return;
            } else {
                console.log("You lose! Scissors beats Paper.");
                computerScore++;
                return;
            }
        case "scissors":
            if (computerChoice === "rock") {
                console.log("You lose! Rock beats Scissors.");
                computerScore++;
                return;
            } else {
                console.log("You win! Scissors beats Paper.");
                humanScore++;
                return;
            }
        }
    } */

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice.toLowerCase()) {
    console.log(`It's a tie! You both chose ${humanChoice}.`);
    return;
  }

  switch (humanChoice) {
    case "rock":
      if (computerChoice === "paper") {
        console.log("You lose! Paper beats Rock.");
        computerScore++;
      } else {
        console.log("You win! Rock beats Scissors.");
        humanScore++;
      }
      break;

    case "paper":
      if (computerChoice === "scissors") {
        console.log("You lose! Scissors beats Paper.");
        computerScore++;
      } else {
        console.log("You win! Paper beats Rock.");
        humanScore++;
      }
      break;

    case "scissors":
      if (computerChoice === "rock") {
        console.log("You lose! Rock beats Scissors.");
        computerScore++;
      } else {
        console.log("You win! Scissors beats Paper.");
        humanScore++;
      }
      break;

    default:
      console.log("Invalid input — please enter rock, paper, or scissors.");
  }
}

function playGame(){
    let humanChoice = ""
    let computerChoice = ""
    humanScore = 0
    computerScore = 0
    
    for (i = 0; i < 5; i++) {
        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();

        console.log(computerChoice);
        playRound(humanChoice, computerChoice);
  }
  console.log(`Your score: ${humanScore}`);
}

playGame();