let homeScore = 0;
let guestScore = 0;

let homeDisplay = document.getElementById("home-score")
let guestDisplay = document.getElementById("guest-score")

console.log(homeScore)
console.log(guestScore)
console.log(homeDisplay)
console.log(guestDisplay)

function addOneToHome () {
    homeScore = homeScore + 1
    homeDisplay.textContent = homeScore
    console.log(homeScore)
}

function addTwoToHome () {
    homeScore = homeScore + 2
    homeDisplay.textContent = homeScore
    console.log(homeScore)
}

function addThreeToHome () {
    homeScore = homeScore + 3
    homeDisplay.textContent = homeScore
    console.log(homeScore)
}

function addOneToGuest () {
    guestScore = guestScore + 1
    guestDisplay.textContent = guestScore
    console.log(guestScore)
}

function addTwoToGuest () {
    guestScore = guestScore + 2
    guestDisplay.textContent = guestScore
    console.log(guestScore)
}

function addThreeToGuest () {
    guestScore = guestScore + 3
    guestDisplay.textContent = guestScore
    console.log(guestScore)
}