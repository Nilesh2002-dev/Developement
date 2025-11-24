const decreaseBtn =document.getElementById("decrease");
const resetBtn =document.getElementById("resetBtn");
const inceraseBtn =document.getElementById("incerase");
const countLabel =document.getElementById("counterLabel");

let count = 0;

inceraseBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
}

decreaseBtn.onclick = function(){
    count--;
    if (count=0) {
        return;
    } 
    countLabel.textContent = count;
}

resetBtn.onclick = function(){
    count=0;
    countLabel.textContent = count;

}