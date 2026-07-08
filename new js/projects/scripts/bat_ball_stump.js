let computerChoice;
let score;
let scoreStr=localStorage.getItem('score');

if(scoreStr!==undefined && scoreStr!==null){
    score = JSON.parse(scoreStr);
} else {
    score = {
        user: 0,
        computer: 0,
        ties: 0,
        displayScore() {
            return `User: ${this.user}, Computer: ${this.computer}, Ties: ${this.ties}`;
        }
    };
}


function playGame() {
    let userChoice = this.innerText;
    userMove(userChoice);

}
function resetScores() {
    score.user = 0;
    score.computer = 0;
    score.ties = 0;

    localStorage.setItem('score', JSON.stringify(score));

    document.getElementById('user-score').innerText = score.user;
    document.getElementById('computer-score').innerText = score.computer;
    document.getElementById('ties-score').innerText = score.ties;
    document.getElementById('result').innerText = '';
}

function showResult(result) {
    localStorage.setItem('result', result);

    document.getElementById('user-score').innerText = score.user;
    document.getElementById('computer-score').innerText = score.computer;
    document.getElementById('ties-score').innerText = score.ties;
    document.getElementById('result').innerText = result;
}

function computerMove() {
    let randomNumber = Math.floor(Math.random() * 3);
    computerChoice = '';
    if(randomNumber === 0){
        computerChoice = 'Bat';
    } else if(randomNumber === 1){
        computerChoice = 'Ball';
    } else {
        computerChoice = 'Stump';
    }

    return computerChoice;
}

function userMove(move) {
    computerChoice = computerMove();
     let result = '';    
   if(move === computerChoice){
        result = "It's a tie!";
        score.ties++;
    }
    else if(
        (move === 'Bat' && computerChoice === 'Ball') ||
        (move === 'Ball' && computerChoice === 'Stump') ||
        (move === 'Stump' && computerChoice === 'Bat')
    ){
        result = 'You win!';
        score.user++;
    }
    else{
        result = 'Computer wins!';
        score.computer++;
    }

    localStorage.setItem('score', JSON.stringify(score));
    
    // alert(`${move} vs ${computerChoice}: ${result}`);
    document.getElementById('user-score').innerText = score.user;
    document.getElementById('computer-score').innerText = score.computer;
    document.getElementById('ties-score').innerText = score.ties;
    showResult(result);
}