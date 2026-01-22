console.log("<<<<<Javascript Is Running")

let player1Turn = true;
// document.querySelector("#player1").classList.add('active');
// console.log(document.querySelector("#player1"));

let player1area = document.querySelector("#player1")
let player2area = document.querySelector("#player2")
player1area.classList.add("active")


let diceImage = document.querySelector("img")

let player1Currentscoreui = document.querySelector('#player1Currentscoreui')
let player2Currentscoreui = document.querySelector('#player2Currentscoreui')


let player1TotalScoreUI = document.querySelector("#player1TotalScoreUI");
let player2TotalScoreUI = document.querySelector("#player2TotalScoreUI");



let currentScore = 0;
let totalScorePlayer1 = 0;
let totalScorePlayer2 = 0;



function RollDiceHandler() {
    // console.log("<<<<<RollDiceHandler")
    let randomnumber = Math.ceil(Math.random() * 6);
    // console.log(">>>>>>>randomnumber")
    diceImage.src = `./image/${randomnumber}.webp`;
    // currentScore += randomnumber
    // player1Currentscoreui.textContent = currentScore;

    if (randomnumber === 1) {

        if (player1Turn) {
            player1Currentscoreui.textContent = 0;

        } else {
            player2Currentscoreui.textContent = 0;
        }


        currentScore = 0;
        player1Turn = !player1Turn;



        player1area.classList.toggle("active");
        player2area.classList.toggle("active");
        return;
    }

    currentScore += randomnumber
    if (player1Turn) {
        player1Currentscoreui.textContent = currentScore;

    } else {
        player2Currentscoreui.textContent = currentScore;
    }
}

let winnerscore = 15;

function holdDiceHandler() {
    console.log(">>>>hold me ");

    if (player1Turn) {
        totalScorePlayer1 += currentScore;
        player1TotalScoreUI.textContent = totalScorePlayer1;
        player1Currentscoreui.textContent = 0;
        if (totalScorePlayer1 >= winnerscore) {
            alert("player1 is the wnner")
        }

    } else {
        totalScorePlayer2 += currentScore;
        player2TotalScoreUI.textContent = totalScorePlayer2;
        player2Currentscoreui.textContent = 0;

        if (totalScorePlayer2 >= winnerscore) {
            alert("player2 is the wnner")
        }
    }

    currentScore = 0;
    player1Turn = !player1Turn;

    player1area.classList.toggle("active");
    player2area.classList.toggle("active");
}
function resetGameHandler() {
    console.log(">>>> New Game Started");

    currentScore = 0;
    totalScorePlayer1 = 0;
    totalScorePlayer2 = 0;
    player1Turn = true; 


    player1TotalScoreUI.textContent = 0;
    player2TotalScoreUI.textContent = 0;
    player1Currentscoreui.textContent = 0;
    player2Currentscoreui.textContent = 0;

    diceImage.src = ""; 

    player1area.classList.add("active");
    player2area.classList.remove("active");
}