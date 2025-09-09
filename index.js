var BOX_SIZE = 30
var ROW_CNT = 20
var COLUMN_CNT = 20
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getRandomInteger(min, max) {
  min = Math.ceil(min); // Ensure min is an integer, rounding up
  max = Math.floor(max); // Ensure max is an integer, rounding down
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomColor() {
    var red = getRandomInteger(0, 255);
    var green = getRandomInteger(0, 255);
    var blue = getRandomInteger(0, 255);

    return `rgb(${red}, ${green}, ${blue})`
 
}

function createBox(row, column) {
    var box = document.createElement("div");

    box.id = `${row}-${column}`;
    box.classList.add("box");

    box.style.left = (column * BOX_SIZE) + "px";
    box.style.top = (row * BOX_SIZE) + "px";
    box.style.backgroundColor = getRandomColor();
    box.style.height = BOX_SIZE + "px"
    box.style.width = BOX_SIZE + "px";
    box.coordinates = [row, column];
    document.body.appendChild(box);
return box; 
}


window.addEventListener("load", async () => { 
    var boxes = [];
    for(var row = 0; row < ROW_CNT; row++) {
        boxes.push([]);
        for(var column = 0; column < COLUMN_CNT; column++) {
            var box = createBox(row, column);
            box.addEventListener("click", (evt) => {
                var box = evt.target;
                box.style.backgroundColor = getRandomColor();
                var boxRow = box.coordinates[0];
                var boxColumn = box.coordinates[1];
                // The box to the right of the box we clicked
                if(boxes[boxRow].length > boxColumn+1){
                    boxes[boxRow][boxColumn+1].style.backgroundColor="white";
                }
                // The neighbor box on the bottom
                if(boxes.length > boxRow+1){
                    boxes[boxRow+1][boxColumn].style.backgroundColor="white";
                }
                // The neighbor box on the top
                if(boxRow-1 > 0){
                    boxes[boxRow-1][boxColumn].style.backgroundColor="white";
                }
                // The neighbor box on the left
                if(boxColumn-1 > 0){
                    boxes[boxRow][boxColumn-1].style.backgroundColor="white";
                }
               //the top left corner
               if(boxColumn-1 > 0 && boxRow-1 > 0){
                    boxes[boxRow-1][boxColumn-1].style.backgroundColor="white";
               }
               if(boxColumn+1 > 0 && boxRow-1 > 0){
                    boxes[boxRow-1][boxColumn+1].style.backgroundColor="white";
               }
               if(boxColumn-1 > 0 && boxRow+1 > 0){
                    boxes[boxRow+1][boxColumn-1].style.backgroundColor="white";
               }
               if(boxColumn+1 > 0 && boxRow+1 > 0){
                    boxes[boxRow+1][boxColumn+1].style.backgroundColor="white"
               }
            })
            boxes[row].push(box)
        }
    }

    // Challenge: Make the boxes change colors when we click on them
    // Clues: Event Handlers - onClick event

    // Challenge: Make the boxes next to the box you click change colors
    // Clues: Track the boxes in an array so you can access neighbors on click

})


// old stuff
    // Lets create a grid of boxes
    // var box = document.getElementById("box");

    // var left = 20;
    // var top = 20;

    // box.style.left = left + "px";
    // box.style.top = top + "px";

    // console.log("Loaded!");
    // console.log("Two seconds later");

    // for(var i = 0; i < 100; i++) {

    //     // Add five pixes to the "left" variable to move the box to the right
    //     left = left + 1;

    //     top = top + 5;

    //     // Move the box to the right left + i pixels
    //     box.style.left = left + "px";

    //     box.style.top = top + "px";

    //     await sleep(100);
    // }
    // for(var i = 0; i < 100; i++) {
    //     left = left + 1;

    //     top = top - 5;

    //     box.style.left = left + "px";

    //     box.style.top = top + "px";

    //     await sleep(100);
    // }

    // for(var i = 0; i < 50; i++) {
    //     left = left - 1; 
    //     top = top +  3; 
    //     box.style.left = left + "px";
    //     box.style.top = top + "px";
    //     await sleep(50)
    // }