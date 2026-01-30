
let choices=document.querySelectorAll(".choice");
let myChoice=0;
let compChoice=0;
let myScore=0;
let compScore=0;

let msg=document.querySelector(".msg");
choices.forEach((choice,index) => {
    choice.addEventListener("click",()=>
    {
        myChoice=index;
        compGen();
        let result=winner();
        if(result==="win")
        {
            myScore++;
        }
        else if(result==="lose")
        {
            compScore++;
        }
        showWinner(result);
        score();
        
    });  
});
function compGen()
{
    compChoice=Math.floor(Math.random()*3);
    console.log(compChoice);
}
function winner()
{
    if(myChoice===compChoice)
    {
        console.log("Draw game");
        return "draw";
    }
    else if(myChoice===0 && compChoice===2 ||myChoice===1 && compChoice===0 ||myChoice===2 && compChoice===1)
    {
        console.log("Congratulation! You win.");
        return "win";
    }
    else
    {
        console.log("You lose.");
        return "lose";
    }
}
 function score()
 {
    document.getElementById("yourScore").innerText=myScore;
    document.getElementById("compScore").innerText=compScore;
    
 }
 
 const showWinner =(result)=>
 {
    if(result==="win")
    {
        msg.innerText="Congratulations! You win";
        msg.style.backgroundColor="Green";
    }
    else if(result==="lose")
    {
        msg.innerText="You lose.Try again.";
        msg.style.backgroundColor="red";
    }
    else
    {
        msg.innerText="Game is draw.";
    }
    
 };
 


