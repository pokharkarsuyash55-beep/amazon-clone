 let computerChoice;
 let score={
    user:0,
    computer:0,
    ties:0,
    displayScore:function(){
        return `User: ${this.user}, Computer: ${this.computer}, Ties: ${this.ties}`;
    }
 };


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
        score.ties++;
    } else if(
        (move === 'Bat' && computerChoice === 'Ball') ||
        (move === 'Ball' && computerChoice === 'Stump') ||
        (move === 'Stump' && computerChoice === 'Bat')
    ){
        result = 'You win!';
        score.user++;
    } else {
        result = 'Computer wins!';
        score.computer++;
    }
    alert(`${move} vs ${computerChoice}: ${result}`);
    document.getElementById('user-score').innerText = score.user;
    document.getElementById('computer-score').innerText = score.computer;
    document.getElementById('ties-score').innerText = score.ties;
    console.log(score.displayScore());   
}