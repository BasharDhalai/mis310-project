const buttons = document.querySelectorAll(".like-button");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        button.textContent = "Liked!";
        console.log("Article liked");
    });
});

const firstButton = document.querySelector(".like-button");
console.log(firstButton);
