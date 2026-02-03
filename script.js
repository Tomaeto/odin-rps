//Gets player's choice and returns corresponding integer
function getHumanChoice() {
    const choices = ["rock", "paper", "scissors"];
    let choice = prompt("Enter your choice (rock, paper, scissors): ").toLowerCase();
    return choices.indexOf(choice);
}

//Gets computer's choice as a random integer from 0 to 2.
//0 = rock
//1 = paper
//2 = scissors
function getComputerChoice() {
    return Math.floor(Math.random() * 3);
}

//Plays a round of RPS, comparing human and computer choices
//Determines winner based on difference between choices
//0 = rock
//1 = paper
//2 = scissors
function  playRound(humanChoice, computerChoice) {
    const choices = ["rock", "paper", "scissors"];
    console.log("Computer chose " + choices[computerChoice]);
    if (humanChoice == computerChoice) {
        console.log("A tie!");
        return 0;
    }
    result = humanChoice -computerChoice;
    if (result == 1 || result == -2) {
        console.log("You win! " + choices[humanChoice] + " beats " + choices[computerChoice]);
        return 1;
    }
    else {
        console.log("You lose! " + choices[computerChoice] + " beats " + choices[humanChoice]);
        return -1;
    }

}

//Plays five rounds of RPS and prints final scores
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let result = 0;
    for (let i = 0; i < 5; i++) {
        console.log("ROUND " + (i + 1));
        result = playRound(getHumanChoice(), getComputerChoice());
        if (result == 1) humanScore++;
        else if (result == -1) computerScore++;
    }
    console.log("FINAL SCORES");
    console.log("Player: " + humanScore);
    console.log("Computer: " + computerScore);
    if (humanScore == computerScore) console.log("You tie!");
    else if (humanScore > computerScore) console.log("You win!");
    else console.log("You lose!");
}

playGame();