// alert("welcome");

document.getElementById("button").addEventListener("click", function(){
    alert("Button clicked!");
});

document.getElementById("pushButton").addEventListener("click", function(){
    alert("Push button clicked!");
});

document.getElementsByClassName("article")[0].innerHTML = "This is a new article content.";

document.querySelector(".article").style.color = "green";

// document.body.innerHTML='<button id="newButton">New Button</button>'; 
    