let gameseq = [];
let userseq = [];
let btns = ["blue", "red", "green", "yellow"];


let started = false;

let level = 0;
let gameScore = document.querySelector(".highScore");
let highestScore = 0;

let h3 = document.querySelector("h3");

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("Game stared");
        started = true;
        levelUp();
    }
    
});


function gameFlash(btn){

    btn.classList.add("flash");

    setTimeout(function(){

        btn.classList.remove("flash");
    }, 250);

}

function levelUp(){

    userseq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() *3);
    let randColour = btns[randIdx];
    let randBtn = document.querySelector(`.${randColour}`);
 
    console.log(randIdx);
    console.log(randColour);
    console.log(randBtn);
    gameFlash(randBtn);

    gameseq.push(randColour);

    score();
  
}

function userFlash(btn){

    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    }, 300);

}


function checkAns (indx){

    

if (gameseq[indx] === userseq[indx]) {

 if(userseq.length == gameseq.length){
    setTimeout(levelUp, 1000);
 }
    
} else {
    h3.innerText = `Game Over,  Your score ${level} And Press any key to start `;
    reset();
    
}


}

function btnPress(){
 
   let btn = this;
   userFlash(btn);

   userColour = btn.getAttribute("id");
  
   userseq.push(userColour);
  
  checkAns(userseq.length-1);
}



let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
   
    
}
function reset(){
    started = false;
    gameseq = [];
    userseq = [];
    level =0;
}


function score() {

    if (highestScore < level) {

        highestScore++;
        gameScore.innerText = `Highest Level: ${highestScore}`;

        
    }
        

    
}
