// simple booking message
function book(place) {
    var msg = "You selected " + place;
    alert(msg);
    console.log(msg);
}

// booking check
function checkBooking() {
    var name = document.getElementById("name").value;
    var destination = document.getElementById("destination").value;

    if (name == "") {
        alert("Please enter your name");
    } 
    else if (destination == "") {
        alert("Please choose destination");
    } 
    else {
        alert("Booking successful!");
        console.log(typeof name);
    }
}
