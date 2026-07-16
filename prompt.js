function patientDetails() {
  let patientName = prompt("Enter the Patient Name : ");
  const confirmName = confirm("Did you enter your name ?");

  if (!confirmName) {
    console.log("please enter the Name");
    patientName = prompt("Enter the Name");
  }

  let mobileNumber = prompt("Enter the Mobile Number : ");

  if (mobileNumber.length !== 10) {
    console.log("Invalid Mobile Number");
    mobileNumber = prompt("Enter the Mobile Number : ")
  }

  let address = prompt("Enter the Address : ");
  const confirmAddress = confirm("Did you fill the address ? ");
  if (!confirmAddress) {
    console.log("please enter the Address");
    address = prompt("Enter the Address : ");
  }
  const department = prompt("Enter the Department :");

  const tokenNo = Math.floor(Math.random() * 100 + 1);

  console.log("--------------------------------------------");
  console.log(" THOUGHTWORKS HOSPITAL ");
  console.log("--------------------------------------------");
  console.log("NAME \t \t" + " : " + patientName);
  console.log("MOBILE NUMBER \t" + " : " + mobileNumber);
  console.log("ADDRESS \t" + " : " + address);
  console.log("DEPARTMENT NAME  " + " : " + department);
  console.log("TokenNo \t" + " : " + tokenNo);
  console.log("--------------------------------------------")
}

// patientDetails();

function guessTheAnimal() {
  const playerName = prompt("Enter your Name");
  const confirmIntrest = confirm("you want to play ?");
  if (confirmIntrest) {
    const actualAnimal = "squirrel";
    let numberOfTimes = 1;

    console.log("ABOUT THE ANIMAL : They are acrobatic, intelligent, and adaptable.")
    while (numberOfTimes <= 5) {
      const userGuess = prompt("Guess the animal : ");

      if (actualAnimal === userGuess) {
        break;
      }

      if (numberOfTimes === 1) {
        console.log("one clue is revealed but You lost one chance😕...");
        console.log(" 🛑 Typically live 5–10 years, but some species can live up to 20 years. ");
      }

      if (numberOfTimes === 2) {
        console.log("one clue is revealed but You lost one chance😕...");
        console.log(" 🛑 They are live in groups and use alarm calls to warn each other of danger.");

      }

      if (numberOfTimes === 3) {
        console.log("one clue is revealed but You lost one chance😕...");
        console.log(" 🛑 They grow thicker fur in colder climates to stay warm. They may also change their diet depending on what's available. ");
      }

      if (numberOfTimes === 4) {
        console.log("Last chance THINK...........");
        console.log(" 🛑 They store food by burying it underground, a behavior called caching and They zigzag to escape predators. ")
      }
      numberOfTimes++;
    }
    const status = numberOfTimes === 6 ? "BETTER LUCK NEXT TIME 🙂 " : "EXCELLENT🤩";
    console.log(status + playerName);
  }
}
//guessTheAnimal();

function guessTheNumber() {
  let n = 1;
  const actualNumber = Math.ceil(Math.random() * 10);

  while (n <= 3) {
    let userGuess = +prompt("Enter the number");
    if (userGuess === actualNumber) {
      break;
    } else if (userGuess > actualNumber) {
      console.log("The guessing number is less than the orginalnumber");
    } else {
      console.log("the guessing number is greater than the orginal number");
    }
    n++;
  }
  const status = n === 4 ? "Better Luck Next Time 😎" : "Intelligent 🤩"
  console.log(status);
}

//guessTheNumber();


function getGame(playerOne, playerTwo) {
  let playerOneScore = 0;
  let playerTwoScore = 0;
  let n = 1;
  while (n < 10) {
    prompt(playerOne + " roll the dice");
    let newScore1 = Math.floor(Math.random() * 6);
    console.log(newScore1);
    playerOneScore = playerOneScore + newScore1;
    console.log("The score of  " + playerOne + " : " + playerOneScore)

    if (playerOneScore >= 15) {
      console.log("CONGRATS 🥳" + playerOne);
      break;
    }
    prompt(playerTwo + " roll the dice");
    let newScore2 = Math.ceil(Math.random() * 6);
    console.log(newScore2);
    playerTwoScore = playerTwoScore + newScore2;
    console.log("The score of " + playerTwo + " : " + playerTwoScore);

    if (playerTwoScore >= 15) {
      console.log("CONGRATS 🥳" + playerTwo);
      break;
    }
    n++;
  }
}

function rollTheDice() {
  const isReady = confirm("Do you want to play ?");
  if (isReady) {
    const playerOne = prompt("Enter your Player One Name : ", "Dora");
    const playerTwo = prompt("Enter your Player Two Name : ", "Buji");
    getGame(playerOne, playerTwo);
  }
}
rollTheDice();