console.log("Script started");

    // Variable to track the number of clicks 
    let clicks = 0;
    // Variable to track the number of the levels
    let clickvalue = 1;

    //Variable to store the click display h1
    let clickDisplay = document.getElementById("click-display");
    let levelDisplay = document.getElementById("level-display");

    // Set inital text
    clickDisplay.innerText = "Clicks: " + clicks;

    //Called when the potato is clicked
    function handleClick() {
    console.log("Click");

    // Add one to click count
    clicks = clicks + 1;

    // update display
    clickDisplay.innerText = "You have this many clicks: " + clicks;

    if (clicks == 10) {
    alert("pop-up alert!")
    }
    else if (clicks>=10) {
        levelDisplay.innerText = "level: 2";
    }

    else if (clicks < 10) {
        levelDisplay.innerText
    }
}