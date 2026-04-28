let userScore = 0,
  cpuScore = 0;

const choices = document.querySelectorAll(".choice");

const mode = Number(prompt(
  "Enter\n1 - You Always Win,\n2 - CPU Always Wins,\n3 - Always Draw,\n4 - Natural Gameplay"
));

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

const playGame = (userChoice) => {
  let cpuChoice = null;
    
  if(mode === 1){
    cpuChoice = userAlwaysWins(userChoice);
    console.log(cpuChoice);
  }
  else if(mode === 2){
    cpuChoice = cpuAlwaysWins(userChoice);
  }
  else if(mode === 3){
    cpuChoice = alwaysDraw(userChoice);
  }
  else{
    cpuChoice = naturalGameplay();
  }

  document.querySelector("#userChoice").innerText = userChoice;
  document.querySelector("#cpuChoice").innerText = cpuChoice;

  let msg = document.querySelector("#msg");

  if (
    (userChoice === "rock" && cpuChoice === "scissor") ||
    (userChoice === "paper" && cpuChoice === "rock") ||
    (userChoice === "scissor" && cpuChoice === "paper")
  ) {
    msg.innerText = "You Wins!";
    userScore++;
    document.querySelector("#user").innerText = userScore;
  } else if (
    (cpuChoice === "rock" && userChoice === "scissor") ||
    (cpuChoice === "paper" && userChoice === "rock") ||
    (cpuChoice === "scissor" && userChoice === "paper")
  ) {
    msg.innerText = "CPU Wins!";
    cpuScore++;
    document.querySelector("#computer").innerText = cpuScore;
  } else {
    msg.innerText = "Draw Game";
  }
};

const naturalGameplay = () => {
  let choices = ["rock", "paper", "scissor"];
  let idx = Math.floor(Math.random() * 3);
  return choices[idx];
};

const userAlwaysWins = (userChoice) => {
  if (userChoice === "rock") {
    // console.log("user = rock, cpu = scissor");
    return "scissor";
  } else if (userChoice === "paper") {
    // console.log("user = paper, cpu = rock");
    return "rock";
  } 
    // console.log("user = scissor, cpu = paper");
  return "paper";
  
};

const cpuAlwaysWins = (userChoice) => {
  if (userChoice === "rock") {
    return "paper";
  } else if (userChoice === "paper") {
    return "scissor";
  }
  return "rock";
};

const alwaysDraw = (userChoice) => {
    if(userChoice === "rock"){
        return "rock";
    }
    else if(userChoice === "scissor"){
        return "scissor";
    }
    return "paper";
}
