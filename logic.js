// Array of colors

const cssColors = [
  "aliceblue",
  "antiquewhite",
  "aqua",
  "aquamarine",
  "azure",
  "beige",
  "bisque",
  "black",
  "blanchedalmond",
  "blue",
  "blueviolet",
  "brown",
  "burlywood",
  "cadetblue",
  "chartreuse",
  "chocolate",
  "coral",
  "cornflowerblue",
  "cornsilk",
  "crimson",
  "cyan",
  "darkblue",
  "darkcyan",
  "darkgoldenrod",
  "darkgray",
  "darkgreen",
  "darkgrey",
  "darkkhaki",
  "darkmagenta",
  "darkolivegreen",
  "darkorange",
  "darkorchid",
  "darkred",
  "darksalmon",
  "darkseagreen",
  "darkslatequality",
  "darkslateblue",
  "darkslategray",
  "darkslategrey",
  "darkturquoise",
  "darkviolet",
  "deeppink",
  "deepskyblue",
  "dimgray",
  "dimgrey",
  "dodgerblue",
  "firebrick",
  "floralwhite",
  "forestgreen",
  "fuchsia",
  "gainsboro",
  "ghostwhite",
  "gold",
  "goldenrod",
  "gray",
  "green",
  "greenyellow",
  "grey",
  "honeydew",
  "hotpink",
  "indianred",
  "indigo",
  "ivory",
  "khaki",
  "lavender",
  "lavenderblush",
  "lawngreen",
  "lemonchiffon",
  "lightblue",
  "lightcoral",
  "lightcyan",
  "lightgoldenrodyellow",
  "lightgray",
  "lightgreen",
  "lightgrey",
  "lightpink",
  "lightsalmon",
  "lightseagreen",
  "lightskyblue",
  "lightslategray",
  "lightslategrey",
  "lightsteelblue",
  "lightyellow",
  "lime",
  "limegreen",
  "linen",
  "magenta",
  "maroon",
  "mediumaquamarine",
  "mediumblue",
  "mediumorchid",
  "mediumpurple",
  "mediumseagreen",
  "mediumslatequality",
  "mediumslateblue",
  "mediumspringgreen",
  "mediumturquoise",
  "mediumvioletred",
  "midnightblue",
  "mintcream",
  "mistyrose",
  "moccasin",
  "navajowhite",
  "navy",
  "oldlace",
  "olive",
  "olivedrab",
  "orange",
  "orangered",
  "orchid",
  "palegoldenrod",
  "palegreen",
  "paleturquoise",
  "palevioletred",
  "papayawhip",
  "peachpuff",
  "peru",
  "pink",
  "plum",
  "powderblue",
  "purple",
  "rebeccapurple",
  "red",
  "rosybrown",
  "royalblue",
  "saddlebrown",
  "salmon",
  "sandybrown",
  "seagreen",
  "seashell",
  "sienna",
  "silver",
  "skyblue",
  "slateblue",
  "slategray",
  "slategrey",
  "snow",
  "springgreen",
  "steelblue",
  "tan",
  "teal",
  "thistle",
  "tomato",
  "transparent",
  "turquoise",
  "violet",
  "wheat",
  "white",
  "whitesmoke",
  "yellow",
  "yellowgreen",
];

// array of messages

const messages = [
  {
    type: "Congratulations !",
    message: "You give correct answer.",
  },
  {
    type: "Try again !",
    message: "Your answer is incorrect, correct answer is",
  },
];

// initialization

const colorScreen = document.querySelector("#displayColor");
const streaks = document.querySelector("#streaks");
const resetColor = document.querySelector("#changeColor");
const actions = document.querySelectorAll("#actions div");
const dialog = document.querySelector("#dialogBox");
const dialogBut = document.querySelector("#buttonMsgContainer");
const msgHead = document.querySelector("#msgHead");
const msgSpan = document.querySelector("#msg");
const answerOption = document.querySelectorAll(".answerOptionBtn");

let min = 0;
let max = cssColors.length-1;
let streaksCount = 0;
let array = [0, 1, 2, 3];

streaks.innerText = streaksCount;

dialog.close(); // dialog box close


// update color function

const updateColor = () => {
  const colorindex = Math.floor(Math.random() * (max - min + 1) + min);
  return cssColors[colorindex];
};

colorScreen.style.backgroundColor = updateColor();

// random options

function randomInputValue() {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function randomOptionsText(){
  randomInputValue();
  answerOption[array[0]].innerText = updateColor();
  answerOption[array[1]].innerText = updateColor();
  answerOption[array[2]].innerText = updateColor();
  answerOption[array[3]].innerText = colorScreen.style.backgroundColor.toLowerCase();
}
randomOptionsText()
// answer check

function answerChecker(val) {
  
  if (val == colorScreen.style.backgroundColor.toLowerCase()) {
    streaksCount++; // Increasing Streak Count
    streaks.innerText = streaksCount; // Updation of streak count on screen
    dialog.showModal(); // open dialog box
    msgHead.innerText = messages[0].type;
    msgSpan.innerText = messages[0].message;
  } else {
    streaksCount = 0; // Reseting streak count
    streaks.innerText = streaksCount; // updation streak count on screen
    dialog.showModal(); // open dialog box
    msgHead.innerText = messages[1].type;
    msgSpan.innerText =
      messages[1].message + " " + colorScreen.style.backgroundColor + ".";
  }
}

answerOption.forEach((btn) => {
  btn.addEventListener("click", () => {
    answerChecker(btn.innerText);
  });
});

// Change color or restart

resetColor.addEventListener("click", () => {
  colorScreen.style.backgroundColor = updateColor();
  randomOptionsText();
});

dialogBut.addEventListener("click", () => {
  colorScreen.style.backgroundColor = updateColor();
  randomOptionsText();
  dialog.close();
});
