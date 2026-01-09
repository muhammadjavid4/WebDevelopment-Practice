function asyncFunc1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("some data 1");
      resolve("success");
    }, 4000);
  });
}
function asyncFunc2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("some data 2");
      resolve("success");
    }, 4000);
  });
}
function asyncFunc3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("some data 3");
      resolve("success");
    }, 4000);
  });
}

console.log("fetching data1 please wait....");
asyncFunc1().then((res) => {
  console.log(res);
  console.log("fetching data2 please wait....");
     asyncFunc2().then((res) => {
     console.log(res);
     console.log("fetching data3 please wait....");
        asyncFunc3().then((res) => {
        console.log(res);
    });
  });
});

function getData(dataId){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data",dataId);
            resolve("success");
        }, 5000);
    });
}

// Promise chain

// let p1=
// getData(1).then((res)=>{
//   console.log(res);
//   getData(2).then((res)=>{
//     console.log(res);
//   });
// });

console.log("getting data 1...");
getData(1)
.then((res)=>{
  console.log("getting data 2...");
  return getData(2);
})
.then((res)=>{
  console.log("getting data 3...");
  return getData(3);
})
.then((res)=>{
  console.log(res);
});


// console.log("fetching data1 please wait....");
// let p1 = asyncFunc1();
// p1.then((res) => {
//   console.log(res);
//   console.log("fetching data2 please wait....");
//   let p2 = asyncFunc2();
//   p2.then((res) => {
//     console.log(res);
//     console.log("fetching data3 please wait....");
//     let p3 = asyncFunc3();
//     p3.then((res) => {
//       console.log(res);
//     });
//   });
// });









// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a Promise");
//     resolve("success");
//     // reject("some error occcured");
// });

// const getPromise=()=>{
//       return new Promise((resolve,reject)=>{
//         console.log("Iam a promise");
//         resolve("success");
//         // reject("error");
//       });
// };

// let prom=getPromise();
// prom.then((res)=>{
//     console.log("promise fulfilled",res);
// });
// prom.catch((err)=>{
//     console.log("promsie rejeted",err);
// });

// function getData(dataId,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataId);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }
//         }, 5000);
//     });
// }

// let myPromise = new Promise((resolve, reject) => {
//   let foodReady = true;
//   console.log("Food is on the way please wait....");
//   setTimeout(()=>{
//   if (foodReady) {
//     resolve("Food delivered ✅");
//   } else {
//     reject("Delivery failed ❌");
//   }
//   }, 4000);
// });

// myPromise
//   .then((message) => {
//     console.log("Success:", message);
//   })
//   .catch((error) => {
//     console.log("Error:", error);
//   });
