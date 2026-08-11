//Gets player's choice and returns corresponding integer
function getHumanChoice() {
    const choices = ["rock", "paper", "scissors"];
    let choice = prompt("Enter your choice (rock, paper, scissors): ").toLowerCase();
    return choices.indexOf(choice);
}

//Plays a round of RPS, comparing human and computer choices
//Determines winner based on difference between choices
//0 = rock
//1 = paper
//2 = scissors


//Plays five rounds of RPS and prints final scores to console
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let result = 0;

    function playRound(humanChoice) {
        const choices = ["rock", "paper", "scissors"];
        const computerChoice = Math.floor(Math.random() * 3);
        const gametrack = document.getElementById("gametrack");
        result = humanChoice - computerChoice;

        gametrack.appendChild(document.createTextNode("Computer chose " + choices[computerChoice]));
        gametrack.appendChild(document.createElement("br"));

        if (humanChoice == computerChoice) {
            gametrack.appendChild(document.createTextNode("A tie!"));
        }
        else if (result == 1 || result == -2) {
            gametrack.appendChild(document.createTextNode("You win! " + choices[humanChoice] + " beats " + choices[computerChoice]));
            humanScore++;
        }
        else {
            gametrack.appendChild(document.createTextNode("You lose! " + choices[computerChoice] + " beats " + choices[humanChoice]));
            computerScore++;
        }
        gametrack.appendChild(document.createElement("br"));

        const pScore = document.getElementById("playScoreP");
        const cScore = document.getElementById("compScoreP");
        pScore.innerText = "Player score: " + humanScore;
        cScore.innerText = "Computer Score: " + computerScore;

        if (humanScore == 5){
            alert("Congratulations! You win!")
            humanScore = 0;
            computerScore = 0;
            gametrack.textContent = '';
        }
        if (computerScore == 5) {
            alert("Sorry! You lose!")
            humanScore = 0;
            computerScore = 0;
            gametrack.textContent = '';
        }
    }

    const rockbtn = document.getElementById("rockbtn");
    const paperbtn = document.getElementById("paperbtn");
    const scissorsbtn = document.getElementById("scissorsbtn");

    rockbtn.addEventListener("click", () => playRound(0));
    paperbtn.addEventListener("click", () => playRound(1));
    scissorsbtn.addEventListener("click", () => playRound(2));
    /*
        for (let i = 0; i < 5; i++) {
            console.log("ROUND " + (i + 1));
            result = playRound(getHumanChoice(), getComputerChoice());
            if (result == 1) humanScore++;
            else if (result == -1) computerScore++;
        }
    */
}

playGame();
