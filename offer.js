let prices=[100,200,300,400,500];

let i=0;

for(let val of prices){
    console.log(val)
    let offer=val/10;
    prices[i]=prices[i]-offer;
    console.log("after offer prices are : ",prices[i]);
    i++;

}

function sum(a,b){
    s=a+b;
    return s;
}
console.log(sum(10,20));