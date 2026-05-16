const INTERVAL = 100;
let x = 0;
let animating = false;
let timerId2;

function move () {
    const fish = document.getElementById("fish");
    x = x - 5;
    fish.style.left = x + "px";
    if(x < -130) {
        x = window.innerWidth;
    }
}

const sBtn = document.getElementById("sBtn");
sBtn.onclick = () => {
    if(!animating){
        timerId2 = setInterval(move,INTERVAL);
        animating = true;
        sBtn.textContent = "ストップ";
    } else {
        clearTimeout(timerId2);
        animating = false;
        sBtn.textContent = "スタート";
    }
};