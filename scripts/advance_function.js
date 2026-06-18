 let score=JSON.parse(localStorage.getItem('score'))||{
                    wins:0,
                    lose:0,
                    tie:0
            }; 

            updateScoreElements();

                /*
            if(!score){
                score={
                    wins:0,
                    lose:0,
                    tie:0
                };
            }*/

            let isAutoPlay=false;
            let intervalId;

            /*
            const autoplay=()=>{

            };*/
            function autoplay(){
                if(!isAutoPlay){
                    intervalId=setInterval(()=>{
                        const playermove=pickComputerMove();
                        playgame(playermove);
                    },1000);
                    isAutoPlay=true;
                }else{
                    clearInterval(intervalId);
                    isAutoPlay=false;
                }
                
            }

            document.querySelector('.js-rock-button').addEventListener('click',()=>{
                playgame('rock');
            });

            document.querySelector('.js-paper-button').addEventListener('click',()=>{
                playgame('paper');
            });

            document.querySelector('.js-scissors-button').addEventListener('click',()=>{
                playgame('scissors');
            });

            document.body.addEventListener('keydown',(event)=>{
                if(event.key === 'r'){
                    playgame('rock');
                }else if( event.key === 'p'){
                    playgame('paper');
                }else if(event.key === 's'){
                    playgame('scissors');
                }
            });

            function playgame(playerMove){
                const computerMove=pickComputerMove();
                let result='';
            
                if(playerMove ==="rock"){

                    if(computerMove==='rock'){
                        result='you win';
                    }else if(computerMove==='paper'){
                        result='tie';
                    }else if(computerMove==='scissors'){
                        result='you lose';
                    }
                    

                }else if(playerMove ==="paper"){

                    if(computerMove==='rock'){
                        result='you win';
                    }else if(computerMove==='paper'){
                        result='tie';
                    }else if(computerMove==='scissors'){
                        result='you lose';
                    }

                }else if(playerMove ==="scissors"){
                     
                    if(computerMove==='rock'){
                       result='you lose';
                    }else if(computerMove==='paper'){
                         result='you win';
                    }else if(computerMove==='scissors'){
                         result='tie';
                    }
                }

                if(result==='you win'){
                    score.wins+=1;
                }else if(result==='you lose'){
                    score.lose+=1;
                }else if(result==='tie'){
                    score.tie+=1
                }

                localStorage.setItem('score',JSON.stringify(score));

                updateScoreElements();

                document.querySelector('.js-result').innerHTML=result;

                document.querySelector('.js-move').innerHTML=
                ` You <img src="images/${playerMove}-emoji.png" class="move-icon">
                <img src="images/${computerMove}-emoji.png" class="move-icon">
                computer`;

            }

            function updateScoreElements(){
                document.querySelector('.js-score')
                .innerHTML=`Wins:${score.wins} Lose:${score.lose} Tie:${score.tie}`;
            }

            function pickComputerMove(){
                const randomNumber=Math.random();
                let computerMove='';
         
                if(randomNumber>=0 && randomNumber<1/3){
                    computerMove='rock';
                }else if(randomNumber>=1/3 && randomNumber<2/3){
                 computerMove='paper';
                }else{
                    computerMove='scissors';
                }

                return computerMove;
            }