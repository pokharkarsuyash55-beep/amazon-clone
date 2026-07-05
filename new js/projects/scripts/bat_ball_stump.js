 let computerChoice;

 function playGame() {
    computerChoice = computerMove();

    let userChoice = this.innerText;

    userMove(userChoice);
   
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
        result = 'It\'s a tie!';
    } else if(
        (move === 'Bat' && computerChoice === 'Ball') ||
        (move === 'Ball' && computerChoice === 'Stump') ||
        (move === 'Stump' && computerChoice === 'Bat')
    ){
        result = 'You win!';
    } else {
        result = 'Computer wins!';
    }
    alert(`${move} vs ${computerChoice}: ${result}`);
}