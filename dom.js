let h3=document.querySelector("h2");
console.dir(h3.innerText);
h3.innerText=h3.innerText+ " Hello Javid Pasha";
h3.style.color="red";

let divs=document.querySelectorAll(".box");

let idx=1;
for(let div of divs){
    div.innerText=`a unique value ${idx}`;
    idx++;
}
let cla=document.querySelector("div");
console.log(cla);

let para=document.querySelector("p");
console.log(para.getAttribute("class"));
console.log(para.setAttribute("class","newpara"));

let heading=document.createElement("h1");
heading.innerText="this is a new heading";
let body=document.querySelector("body")
body.prepend(heading);
heading.remove();
// document.body.appendChild(heading);
// let h=document.querySelector("h1");
// h.remove();
let Btn=document.createElement("button");
Btn.innerText="Click Me!";
Btn.style.backgroundColor="red";
Btn.style.color="white";
Btn.style.padding="10px";
Btn.style.borderRadius="5px";
Btn.style.border="5px solid black";
Btn.style.fontSize="20px";
Btn.style.cursor="pointer";
Btn.style.margin="10px";

let aang=document.querySelector("body");
aang.prepend(Btn);

let para1=document.querySelector("p");
para1.classList.add("newcontent");
// console.log(para1.getAttribute("class"));
// console.log(para1.setAttribute("class","newcontent"));
