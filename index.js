let inc=document.getElementById("inc");
let dec=document.getElementById("dec");
let reset=document.getElementById("reset");
let count =document.getElementById("count");
let submit=document.getElementById("submit");
let load=document.getElementById("load");

let counter=0;

inc.addEventListener("click",()=>{
    counter++;
    count.innerText=counter;
});

dec.addEventListener("click",()=>{
    counter--;
    count.innerText=counter;
});

reset.addEventListener("click",()=>{
    counter=0;
    count.innerText=counter;
});

submit.addEventListener("click",()=>{
    // let input=document.getElementById("input").value;
    // console.log(input);
    localStorage.setItem("count", counter);

    console.log("Counter value saved to localStorage:", counter);
});

load.addEventListener("click",()=>{
    let savedCount = localStorage.getItem("count");     
    if (savedCount !== null) {
        counter = parseInt(savedCount);
        count.innerText = counter;
        console.log("Counter value loaded from localStorage:", counter);
    }
});