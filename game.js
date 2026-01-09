let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const msgCont=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

const genCompChoice=()=>{
    const options=["rock","paper","scissor"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];

};

const drawGame=()=>{
    console.log("Game was draw.");
    msg.innerText="Game was draw.Play again!";
    msgCont.style.backgroundColor="brown";

}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userscore++;
        userScorePara.innerText=userscore;
        console.log("you win!");
        msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
        msgCont.style.backgroundColor="green";
    }
    else{
        compscore++;
        compScorePara.innerText=compscore;
        console.log("you lose!");
        msg.innerText=`You Lose! ${compChoice} beats your ${userChoice}`;
        msgCont.style.backgroundColor="red";


    }
}
const playGame=(userChoice)=>{
    console.log("user choice=",userChoice);
    const compChoice=genCompChoice();
    console.log("comp choice = ",compChoice);

    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
           userWin = compChoice==="paper" ? false : true;
        }
        else if(userChoice==="paper"){
            userWin = compChoice==="scissor" ? false : true;
        }
        else{
            userWin= compChoice==="rock" ? false : true;
        }

        showWinner(userWin,userChoice,compChoice);
    }

};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
    const userChoice=choice.getAttribute("id");
    console.log("the choice was clicked",userChoice);
    playGame(userChoice);
    });
}); 
