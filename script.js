var jokeList = require('./jokes');

function getJoke() {
  var index = Math.floor(Math.random() * jokeList.length);
  var joke = jokeList[index];
  document.getElementById("joke").innerHTML = joke.text
}
