 function playGame() {
    let computerChoice = computerMove();

    let userChoice = this.innerText;
    let result = '';    
    if(userChoice === computerChoice){
        result = 'It\'s a tie!';
    } else if(
        (userChoice === 'Bat' && computerChoice === 'Ball') ||
        (userChoice === 'Ball' && computerChoice === 'Stump') ||
        (userChoice === 'Stump' && computerChoice === 'Bat')
    ){
        result = 'You win!';
    } else {
        result = 'Computer wins!';
    }
    alert(`${userChoice} vs ${computerChoice}: ${result}`);
}

function computerMove() {
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = '';
    if(randomNumber === 0){
        computerChoice = 'Bat';
    } else if(randomNumber === 1){
        computerChoice = 'Ball';
    } else {
        computerChoice = 'Stump';
    }

    return computerChoice;
}