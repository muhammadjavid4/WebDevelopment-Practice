let para=document.querySelector(".myClass");
console.log(para);
para.innerText="Hello World!";
para.style.color="red";
para.style.fontSize="30px";
para.style.backgroundColor="yellow";

let btn=document.querySelector("#btn");
btn.style.padding="10px";
btn.style.fontSize="20px";
btn.style.backgroundColor="lightblue";
btn.style.border="none";
btn.style.borderRadius="5px";

btn.addEventListener("click", function(){
    btn.style.backgroundColor="green";
});

let heading=document.querySelector("h1");
heading.remove();

let head=document.querySelector("#heading");
head.remove();

let but=document.querySelector("#but");
but.remove();


let newbtnn=document.createElement("button");
newbtnn.innerText="Click Me";
newbtnn.style.padding="10px";
newbtnn.style.backgroundColor="orange";

document.querySelector("body").prepend(newbtnn);

















































function sum(a, b) {
    return a + b;
}

console.log(sum(5, 10)); // Output: 15

let sum2=function(a, b) {
    return a + b;
}

console.log(sum2(5, 10));

const sum3=(a, b)=>{
    return a + b;
}

console.log(sum2(5, 10));

const vowelCount=(str)=>{
    let count=0;
    for(let char of str){
        if(char==='a' || char==='e' || char==='i' || char==='o' || char==='u' ||
           char==='A' || char==='E' || char==='I' || char==='O' || char==='U'){
            count++;
        }
    }
    return count;
}
console.log(vowelCount("javid"));

let a=[1,2,3,4,5];
for(let val of a){
    console.log(val);
}

let arr=[1,2,3,4,5];

arr.forEach(function printValue(val){
    console.log(val);
})

arr.forEach((val,idx,arr)=>{
    console.log(val);
})

let brr=[1,2,3,4,5];
brr.forEach((val)=>{
    // for(let val of brr){
    //     console.log(val**2);
    // }
    console.log(val**2);
})

let crr=[1,2,3,4,5];

let calSquare=(num)=>{
    console.log(num**2);
}

crr.forEach(calSquare);


let drr=[1,2,3,4,5,6];

drr.map((val)=>{
    console.log(val**2);
})

let newDrr=drr.map((val)=>{
    return val**2;
})

console.log(newDrr);

let err=[1,2,3,4,5,6];

let newErr=err.filter((val)=>{
    return val%2===0;
})

console.log(newErr);

let frr=[1,2,3,4];

let newFrr=frr.reduce((acc, val)=>{
    return acc+val;
},0)

console.log(newFrr);

let grr=[1,3,1,5,4,0,8,1];

let newGrr=grr.reduce((acc, val)=>{
    // if(val>acc){
    //     acc=val;
    // }
    return val>acc ? val : acc;
},0)

console.log(newGrr);

let n=prompt("Enter a number: ");
let hrr=[];
for(let i=1;i<=n;i++){
    hrr[i-1]=i;
    // hrr.push(i);
}
console.log(hrr);

let newHrr=hrr.reduce((acc, val)=>{
    return acc+val;
},1)

console.log(newHrr);
