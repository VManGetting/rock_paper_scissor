let humanScore = 0;
let computerScore = 0;


//new function to get ComputerChoice from one to three
function getComputerChoice() {
  let result = Math.floor(Math.random() * 3) + 1;  
  switch (result) {
    case 1:
        return "rock";
        break;
    case 2:
        return "scissor";
        break;
    case 3:
        return "paper";
        break;
    default:
        console.log("done");
  }
    console.log("Computer selection is: "+ result);

};


function getHumanChoice() {
    let userChoice = prompt("Please enter your choice: Rock, Paper, Scissor;");
    //Should have additional code to double check inputs for validity and correctness
    console.log("Humans choice is: " + userChoice);
    return userChoice;
};


function playRound(humanChoice, computerChoice) {
  let personsSelection = humanChoice.toLowerCase();  //to make insensitive string.toLowerCase()
  let computersSelection = computerChoice;
  console.log("In playRound persons selection is: " + personsSelection);
  console.log("In playRound computer's selection is: " + computersSelection);

  if(personsSelection === "rock" && computersSelection === "scissor"  ||
    personsSelection === "scissor" && computersSelection === "paper"  ||
    personsSelection === "paper" && computersSelection === "rock"
) {
    humanScore++;
    console.log("Human wins");
  } else {
    computerScore++;
    console.log("Computer wins");
  }
}


function playGame() {
    for(i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    };
    console.log("Final human score: " + humanScore);
    console.log("Final computer score: " + computerScore);
};


