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

const birdPlay = document.getElementById("birdPlay");
const birdIcon = document.getElementById("birdIcon");
birdIcon.addEventListener("click", function(){
    if(birdPlay.paused){
        birdPlay.play()
        birdIcon.className = "fa-solid fa-music"
    } else{
        birdPlay.pause()
        birdIcon.className = "fa-solid fa-dove"
    }
})

const guitarPlay = document.getElementById("guitarPlay");
const guitarIcon = document.getElementById("guitarIcon");
guitarIcon.addEventListener("click", function(){
    if(guitarPlay.paused){
        guitarPlay.play()
        guitarIcon.className = "fa-solid fa-music"
    } else{
        guitarPlay.pause()
        guitarIcon.className = "fa-solid fa-guitar"
    }
})

const codingPlay = document.getElementById("codingPlay");
const codingIcon = document.getElementById("codingIcon");
codingIcon.addEventListener("click", function(){
    if(codingPlay.paused){
        codingPlay.play()
        codingIcon.className = "fa-solid fa-music"
    } else{
        codingPlay.pause()
        codingIcon.className = "fa-solid fa-code"
    }
})

const volumeInput = document.getElementById("volume-input");
volumeInput.addEventListener("input", function(){
    birdPlay.volume = volumeInput.value / 100
    guitarPlay.volume = volumeInput.value / 100
    codingPlay.volume = volumeInput.value / 100
})