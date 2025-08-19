var tiles;
var previousNum;
var numSelected;
var emptyTile;
var win;


function initialize() {
    numSelected = 0;
    tiles = document.querySelectorAll("span");
    previousNum = -1;
    emptyTile = 15; //the index of the current empty tile
    win = true;


    for (var i = 0; i < tiles.length; i++ ) {
        tiles[i].addEventListener('click', function(i) {
            selected(i);
        }.bind(this, i));
    }


    const button = document.querySelector("button");
    button.addEventListener('click', function() {
        shuffle();
    });


    shuffle();
}


const DARK_BLUE = "rgb(58, 79, 145)";

function findDarkTileIndex() {
  for (let i = 0; i < tiles.length; i++) {
    if (getComputedStyle(tiles[i]).backgroundColor === DARK_BLUE) {
      return i;
    }
  }
  return -1; // fallback if not found
}

function shuffle() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  // find whichever span currently looks dark-blue
  const darkIndex = findDarkTileIndex();

  for (let i = 0; i < tiles.length; i++) {
    if (i === darkIndex) {
      // always keep the dark-blue tile empty
      tiles[i].textContent = "";
      tiles[i].setAttribute("selected", "empty");
      emptyTile = i;
    } else {
      // assign a random number to all *other* tiles
      const r = Math.floor(Math.random() * numbers.length);
      tiles[i].textContent = numbers[r];
      tiles[i].setAttribute("selected", "false");
      numbers.splice(r, 1);
    }

    // optional: clear any selection outline
    tiles[i].style.outline = "0px solid #4089ff";
  }
}


function selected(num) {
    if (tiles[num].getAttribute("selected") != "empty") {
        for (var i = 0; i < tiles.length; i++ ) {
            tiles[i].style.outline = "0px solid #4089ff";
        }
        tiles[num].style.outline = "6px solid #4089ff";


        previousNum = num;
        numSelected++;
    } else if (numSelected >= 1) {
        tiles[previousNum].style.outline = "0px solid #4089ff"; //the tile won't stay selected if the user clicks on the empty slot
        numSelected = 0;
        if (emptyTile < 4) { //if it is in row 1
            let down = emptyTile + 4;
            let left = emptyTile - 1;
            let right = emptyTile + 1;


            if (previousNum == down) {
                swap(previousNum, num);
            } else if (previousNum == left && left >= 0) {
                swap(previousNum, num);
            } else if (previousNum == right && right < 4) {
                swap(previousNum, num);
            }
        } else if (emptyTile < 8) { //if it is in row 2
            let up = emptyTile - 4;
            let down = emptyTile + 4;
            let left = emptyTile - 1;
            let right = emptyTile + 1;


            if (previousNum == up) {
                swap(previousNum, num);
            } else if (previousNum == down) {
                swap(previousNum, num);
            } else if (previousNum == left && left >= 4) {
                swap(previousNum, num);
            } else if (previousNum == right && right < 8) {
                swap(previousNum, num);
            }
        } else if (emptyTile < 12) { //if it is in row 3
            let up = emptyTile - 4;
            let down = emptyTile + 4;
            let left = emptyTile - 1;
            let right = emptyTile + 1;


            if (previousNum == up) {
                swap(previousNum, num);
            } else if (previousNum == down) {
                swap(previousNum, num);
            } else if (previousNum == left && left >= 8) {
                swap(previousNum, num);
            } else if (previousNum == right && right < 12) {
                swap(previousNum, num);
            }
        } else if (emptyTile < 16) { //if it is in row 4
            let up = emptyTile - 4;
            let left = emptyTile - 1;
            let right = emptyTile + 1;


            if (previousNum == up) {
                swap(previousNum, num);
            } else if (previousNum == left && left >= 12) {
                swap(previousNum, num);
            } else if (previousNum == right && right < 16) {
                swap(previousNum, num);
            }
        }
    }
}


function swap(index, empty) {
    var temp = tiles[index].innerHTML;
    tiles[index].innerHTML = tiles[empty].innerHTML;
    tiles[empty].innerHTML = temp;


    tiles[empty].setAttribute("selected", "false");
    tiles[index].setAttribute("selected", "empty");


    var tempStyle = tiles[index].getAttribute("style");
    tiles[index].setAttribute("style", tiles[empty].getAttribute("style"));
    tiles[empty].setAttribute("style", tempStyle);


    emptyTile = index;
    // checkWin();
}


function checkWin() {
    var count = 1;
    for (var i = 0; i < tiles.length-1; i++) {
        if (tiles[i].innerHTML != count) {
            // win = false;
            return false;
        }
        count++;
    }
    return true;
}
