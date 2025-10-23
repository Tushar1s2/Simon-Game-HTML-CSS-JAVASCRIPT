let gameSeq = [];
let userSeq = [];
let btns = ["red", "green", "purple", "yellow"];

let started = false;
let h2 = document.querySelector("h2");

let level = 0;
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game Started");
        started = true;
    }
    levelUp();
});
function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 100);
}
function levelUp() {
    userSeq=[];
    level++;
    h2.innerText = (`Level${level}`);

    let randIndx = Math.floor(Math.random() * 4);
    let randColor = btns[randIndx];
    let randBtn = document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    
}
function checkAns(indx) {
    if (userSeq[indx] == gameSeq[indx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp,1000);
        }
    }
    else {
            h2.innerHTML = `Game over. Your Score is${level}Press any key to start`;
            document.querySelector("body").style.backgroundColor="red";
            setTimeout(function(){
                document.querySelector("body").style.backgroundColor="white";
            },150)
            reset();
        }

}
function btnPress() {
    let btn = this;
    btnFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allBtn = document.querySelectorAll(".btn");
for (btn of allBtn) {
    btn.addEventListener("click", btnPress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}