let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const userImg=document.querySelector("#user-img");
const compImg= document.querySelector("#comp-img");

// Computer choice
const gencompchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};

// Game logic
const playGame = (userchoice) => {
    const compchoice = gencompchoice();

    console.log("User:", userchoice);
    console.log("Computer:", compchoice);

    if (userchoice === compchoice) 
    {
        msg.innerText = "Game Draw!";
        userImg.src = userchoice + ".png";
        compImg.src = compchoice + ".png";
        return;
    }

    let userwin = true;

    if (userchoice === "rock") 
    {
        userwin = compchoice === "paper" ? false : true;
    } 
    else if (userchoice === "paper") 
    {
        userwin = compchoice === "scissor" ? false : true;
    } 
    else if (userchoice === "scissor") 
    {
        userwin = compchoice === "paper" ? false : true;
    }

    if (userwin) 
    {
        userScore++;
        userScorePara.innerText = userScore;  
        msg.innerText = "You Win!";
        userImg.src = userchoice + ".png"
        compImg.src = compchoice + ".png"
    } 
    else 
    {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = "Computer Wins!";
        userImg.src = userchoice + ".png"
        compImg.src = compchoice + ".png"
    }
};

// Click events
console.log(choices);
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});
