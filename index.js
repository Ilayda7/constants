// const = a variable that cant be CHANGED

const PI = 3.14159;     // string olunca buyuk harf olmasina gerek yok
let radius;
let circumference;

// PI = 420.59;  cant do this!

radius = Number(radius);


document.getElementById("mySubmit").onclick = function(){
    radius = document.getElementById("myText").value;
    radius = Number(radius);
    circumference = 2 * PI * radius;
    document.getElementById("myH3").textContent = circumference + "cm";
}