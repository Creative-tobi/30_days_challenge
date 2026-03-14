let kilo = document.getElementById("kilo");
let output = document.querySelector(".output").innerHTML;

let basefair = 1000;
let kiloRate = 500;

function distancecRate() {
    let kilo = document.getElementById("kilo").value;
    if(kilo > 1 && !isNaN(kilo)){
     total = Number(basefair + (kilo * kiloRate)); 
    }

    // output = total;
    document.querySelector(".output").textContent = total;
}

kilo.addEventListener("keyup", distancecRate)

