
// 1. Declare an empty array using JS literal notation
let studentNames = [];


// 2. Declare an empty array using JS object notation
let studentNames2 = new Array();


// 3. Declare and initialize a strings array
let fruits = ["Apple", "Banana", "Mango", "Orange"];


// 4. Declare and initialize a numbers array
let numbers = [10, 20, 30, 40, 50];


// 5. Declare and initialize a boolean array
let boolArray = [true, false, true, false];


// 6. Declare and initialize a mixed array
let mixedArray = ["Ali", 25, true, 99.5];


// 7. Education qualifications array
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h2>Qualifications:</h2>");

for (let i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}


// 8. Student scores and percentages
let students = ["Ali", "Ahmed", "Sara"];
let scores = [420, 380, 450];
let totalMarks = 500;

document.write("<h2>Student Scores & Percentages:</h2>");

for (let i = 0; i < students.length; i++) {
    let percentage = (scores[i] / totalMarks) * 100;

    document.write(
        "Score of " + students[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>"
    );
}


// 9. Colors array operations
let colors = ["Red", "Green", "Blue"];

document.write("<h2>Initial Colors:</h2>" + colors + "<br><br>");


// a. Add color to beginning
let colorStart = prompt("Enter a color to add at beginning:");
colors.unshift(colorStart);

document.write("After adding at beginning: " + colors + "<br>");


// b. Add color to end
let colorEnd = prompt("Enter a color to add at end:");
colors.push(colorEnd);

document.write("After adding at end: " + colors + "<br>");


// c. Add two more colors to beginning
colors.unshift("Yellow", "Pink");

document.write("After adding two colors at beginning: " + colors + "<br>");


// d. Delete first color
colors.shift();

document.write("After deleting first color: " + colors + "<br>");


// e. Delete last color
colors.pop();

document.write("After deleting last color: " + colors + "<br>");


// f. Add color at desired index
let addIndex = +prompt("Enter index where you want to add color:");
let addColor = prompt("Enter color name:");

colors.splice(addIndex, 0, addColor);

document.write("After adding color at desired index: " + colors + "<br>");


// g. Delete colors from desired index
let deleteIndex = +prompt("Enter index to delete color(s):");
let deleteCount = +prompt("How many colors you want to delete?");

colors.splice(deleteIndex, deleteCount);

document.write("After deleting color(s): " + colors + "<br>");


// 10. Sort student scores in ascending order
let studentScores = [320, 230, 480, 120];

document.write("<h2>Student Scores:</h2>");
document.write("Original Scores: " + studentScores + "<br>");

studentScores.sort(function(a, b) {
    return a - b;
});

document.write("Sorted Scores: " + studentScores);
