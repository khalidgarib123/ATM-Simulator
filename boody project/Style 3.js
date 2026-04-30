console.log("JavaScript Connected Successfully");
var body = document.body;
body.style.background = "linear-gradient(135deg, #eef2f3, #8e9eab)";
console.log(typeof body);
var sections = document.getElementsByClassName("section");
console.log("Number of sections = " + sections.length);

var i = 0;
while (i < sections.length) {
    sections[i].style.border = "2px solid #243b55";
    sections[i].style.backgroundColor = "white";
    sections[i].style.transition = "0.3s";
    i++;
}
var buttons = document.getElementsByTagName("button");
console.log("Buttons count: " + buttons.length);

for (var j = 0; j < buttons.length; j++) {
    buttons[j].onmouseover = function () {
        this.style.backgroundColor = "#141e30";
        this.style.color = "white";
        console.log("Hover on " + this.innerText);
    };

    buttons[j].onmouseout = function () {
        this.style.backgroundColor = "#243b55";
    };
}
var pageTitle = document.title;
if (pageTitle == "Engineering University") {
    console.log("Welcome to Engineering Page");
} else if (pageTitle == "Medical College") {
    console.log("Welcome to Medical Page");
} else {
    console.log("Welcome to Faculty Page");
}
var visits = 0;
visits++;
console.log("Page visits = " + visits);
