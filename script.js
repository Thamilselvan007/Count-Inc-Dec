var count = document.getElementById("count");
var Incbtn = document.getElementById("Incbtn");
var resbtn = document.getElementById("resbtn");
var decbtn = document.getElementById("decbtn");

function updatecolor(){
    var value = parseInt(count.textContent);
    if(value<0){
        count.style.color = "red";
    }
    else if(value>0){
         count.style.color = "green";
    }
    else{
        count.style.color = "black";
    }
}

Incbtn.addEventListener("click", () => {
    count.textContent = parseInt(count.textContent)+1;
    updatecolor();
});
decbtn.addEventListener("click", () => {
    count.textContent = parseInt(count.textContent)-1;
    updatecolor();
});
resbtn.addEventListener("click", () => {
    count.textContent = 0;
    updatecolor();
}); 