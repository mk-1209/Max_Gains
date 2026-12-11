const dataForm = document.getElementById("data-form");

if (dataForm) {
  dataForm.addEventListener("submit", function (event) {
    //preventing the "get" method from puting data into the url
    event.preventDefault();
    // Handle form submission logic here:

    //This line was written with help from previous Knowledge Pillars lessons,
    //as well as Google's Gemini, and VSCodes' suggestions feature
    let checkedBoxes = document.querySelectorAll("input[name=day]:checked");
    //This line was created with the same resources as mentioned above
    //For consise clarity, all lines of code written with help of resources other than the MDN  and stack overflow will be marked with a comment containing: [!]
    //This line takes the array created in the previous line, and uses the map funciton to assign each box to a value, which is then stored in the availableDays variable
    let availableDays = Array.from(checkedBoxes).map((box) => box.value);

    //Creating the variable to store available time:
    // (This line creates a variable assigned to the value of the input field "time_available"))
    let availableTime = document.getElementById("time_available").value;
    // [!]
    // To my understanding, localStorage is a way to save data in even when the browswer closes, but it only saves text
    // So to get around that, it is saved as a string using JSON.stringify, which converts the data into a string format
    localStorage.setItem("availableDays", JSON.stringify(availableDays));
    localStorage.setItem("availableTime", JSON.stringify(availableTime));

    // alert(`Form submitted. Available days: ${JSON.stringify(availableDays)} | Available time: ${availableTime}`);

    //[!]
    //I understand exactly what this line does, I had to use AI to find the exact functions to call/the syntax
    window.location.href = "schedule.html";
  });
}

//[!]
// I had to use AI to find the exact functions to call/the syntax, but I understand exactly what this line does:
// *It assigns the value of the localStorage item we just saved to a variable, and we use JSON.parse to "undo" the JSON.stringify we used to save the string
let recordedDays = JSON.parse(localStorage.getItem("availableDays"));
let recordedTime = JSON.parse(localStorage.getItem("availableTime"));

//Writing the logic to display the recorded days and time on the schedule.html page:

//[!]
// I used the VSCode suggestions for this line, but heres what it does:
//Uses the math.round funtion to take the recordedTime, divide it by ten to move over the decimal to the left, then it rounds the value, then moves the decimal back right.
//Here's a walk through:
// 47 -> 4.7 -> 5 (rounded) -> 50
let roundedTime = Math.round(recordedTime / 10) * 10;

//While i could combine line 43 and 46, I will keep them separate for more clarity, as well as make it easier to change the calculated time period each exercise takes

let numberOfSets = roundedTime / 10;

const legDay = [
  "Squats; 2 x 4-8",
  "Leg Extension; 2 x 8-15",
  "Leg Curl; 2 x 6-10",
  "Hip Abduction; 2 x 6-12;",
  "Hip Adduction; 2 x 6-12;",
  "Calf Raises 2 x 8 - 15",
];
const pushDay = [
  "Bench Press; 2 x 4 - 10",
  "Overhead Tricep Extension; 2 x 8 - 15",
  "Lateral Raises; 2 x 6 - 12",
  "Chest Flyes; 2 x 6 - 12",
  "Dips; 2 x 4 - 10",
  "Y-Raises; 2 x 6 -12",
];
const pullDay = [
  "Lat Pulldown; 2 x 6 -12",
  "Horizontal Rows; 2 x 6 -12",
  "Kelso Shrugs; 2 x 6 -12",
  "Preacher Curls; 2 x 8 - 15",
  "Reverse Curls; 2 x 6 -12",
  "Forearm Curls; 2 x 6 -12",
];

const workoutRotation = [legDay, pushDay, legDay, pullDay];

//creating variables for the ids for the td values inside the table, the plan is to append the number it corresponds to, so i don't have to write out a change for each box
const monTdValue = "mon-ex-";
const tueTdValue = "tue-ex-";
const wedTdValue = "wed-ex-";
const thuTdValue = "thu-ex-";
const friTdValue = "fri-ex-";
const satTdValue = "sat-ex-";
const sunTdValue = "sun-ex-";
//Creating a variable here so when we run through the for loop, we compare these variables to the list of the users selected avaiable days
const daysOfTheWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
//an array for the loops to cycle through which "id baseplate" they it has to use
const orderOfTdValues = [
  monTdValue,
  tueTdValue,
  wedTdValue,
  thuTdValue,
  friTdValue,
  satTdValue,
  sunTdValue,
];
//[!]
//A considerable portion of the exact "wording/function choice" was aided by Gemini, however, the logic was mapped out and created originally by me.
let rotationIndex = 0;

for (let d = 0; d < 7; d++) {
  let currentDay = daysOfTheWeek[d];
  let currentTdValue = orderOfTdValues[d];

  if (recordedDays.includes(currentDay)) {
    let currentDaysWorkout = workoutRotation[rotationIndex % 4];
    rotationIndex++;
    let maxExercises = Math.min(numberOfSets,6);
    for (let i = 0; i < maxExercises; i++) {
      let TdId = currentTdValue + (i + 1);

      document.getElementById(TdId).innerHTML = currentDaysWorkout[i];
    }
  }
}
