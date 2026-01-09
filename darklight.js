let myMode=document.querySelector("#btn");
let mycurmode="light";
let mybody=document.querySelector("body");
myMode.style.cursor="pointer";
myMode.style.padding="10px";
myMode.style.borderRadius="5px";
myMode.style.border="none";
myMode.style.backgroundColor="grey";
myMode.style.color="white";
myMode.style.fontSize="20px";
myMode.style.fontWeight="bold";
myMode.style.position="fixed";
myMode.style.top="10px";
myMode.style.right="10px";
myMode.style.zIndex="1000";
myMode.textContent="Toggle Dark/Light Mode";
myMode.style.boxShadow="0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)";
myMode.style.transition="0.3s";
document.body.appendChild(myMode);
BigInt.mouseOver=()=>{
myMode.boxShadow="0 8px 16px 0 rgba(0, 0, 0, 0.2), 0 12px 40px 0 rgba(0, 0, 0, 0.19)";
myMode.style.transform="scale(1.1)";
myMode.style.transition="0.3s";
myMode.style.cursor="pointer";

}
// myMode.addEventListener("click",()=>{
//     if(mycurmode==="light"){
//         mycurmode="dark";
//         document.body.style.backgroundColor="black";
//         document.body.style.color="white";
//     }
//     else{
//         mycurmode="light";
//         document.body.style.backgroundColor="white";
//         document.body.style.color="black";
//     }
//     console.log(mycurmode);

// });
myMode.addEventListener("click",()=>{
    if(mycurmode==="light"){
        mycurmode="dark";
        mybody.classList.remove("light");
        mybody.classList.add("dark");
    }
    else{
        mycurmode="light";
        mybody.classList.remove("dark");
        mybody.classList.add("light");
    }
    console.log(mycurmode);

});

let body=document.querySelector("body");
let hello=document.createElement("h1");
hello.textContent="Hello World";
body.appendChild(hello);

let h2=document.querySelector("h2");
const pasha=()=>{
    h2.textContent="Welcome to 30 Days Of JavaScript";
    h2.style.color="green";
    h2.backgroundColor="lightgrey";
    h2.style.cursor="pointer";
}

h2.addEventListener("click",pasha);

function muhammad(){
    console.log("Muhammad is the best");
}

let muhammad1=function(){
    console.log("Muhammad is the best");
}
const muhammad2=()=>{
    console.log("Muhammad is the best");
}

muhammad();
muhammad1();
muhammad2();