// GET THE BUTTONS AND MESSAGE
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const message = document.getElementById("message");

// WHEN YES IS CLICKED
yesButton.addEventListener("click", function() {
    message.textContent = "YAAAAYYYYY! THANKSSOOOMUCH!🥺😍😘🥰";

    noButton.style.display = "none";
    yesButton.style.display= "none";
});

// WHEN NO IS CLICKED

noButton.addEventListener("click", function () {
    message.textContent = "Oops! That options is unavailable😕";

    //MAKE NO BUTTON REAPPEAR AFTER 2 SECONDS
    setTimeout(function () {
        yesButton.style.display = "inline-block";
        message.textContent = "PLEASE CONSIDER! 🥺";
    }, 2000);
});