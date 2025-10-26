const countButton = document.getElementById("button-count");
countButton.addEventListener("click", function() {
    const countDistraction = document.getElementById("distraction-count");
    let countNumber = Number(countDistraction.innerHTML);
    countNumber++;
    countDistraction.innerHTML = countNumber;
    if(countNumber === 5) {
        alert("You have been distracted 5 times!");
    }
});

