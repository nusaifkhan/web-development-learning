
var randomNumber1 = Math.floor(Math.random() * 6) + 1;      //random number between 1-6

var randomDiceImage = "dice" + randomNumber1 + ".png"; //dice 1 png to dice 6 png

var randomImageSource = "images/" + randomDiceImage; //images/dice1.png-dice6.png

var image1 = document.querySelectorAll("img") [0]; //

image1.setAttribute("src" , randomImageSource);


var randomnumber2 = Math.floor(Math.random() * 6) +1;

var randomImageSource2 = "images/dice" + randomnumber2 + ".png";

document.querySelectorAll("img") [1].setAttribute("src", randomImageSource2);

//if player 1 wins

if (randomNumber1 > randomnumber2) {
    document.querySelector("h1").innerHTML = "⛳️Player 1 Wins!";
}
else if (randomnumber2 > randomNumber1) {
    document.querySelector("h1").innerHTML = "Player 2 wins⛳️";
}
else{
    document.querySelector("h1").innerHTML = "draw!";
}