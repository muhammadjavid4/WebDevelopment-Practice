let mouseHover=document.querySelector("#box");
let body=document.querySelector("body");
let currMode="light";

mouseHover.addEventListener("mouseover",()=>{
    if(currMode==="light"){
           currMode="dark";
           mouseHover.style.Color="yellow";
           body.classList.add("dark");
           mouseHover.classList.add("darkBox");
           mouseHover.classList.remove("lightBox");
        //    body.classList.remove("light");
        //    body.alert("dark mode activated");
        // body.style.backgroundColor="black";
        // mouseHover.style.color="white";
        // currMode="dark";
    }
    else{
           currMode="light";
           body.classList.add("light");
           body.classList.remove("dark");
           body.alert("light mode activated");
           mouseHover.classList.add("lightBox");
           mouseHover.classList.remove("darkBox");
           
        // body.style.backgroundColor="white";
        // mouseHover.style.color="black";
        // currMode="light";
    }
});