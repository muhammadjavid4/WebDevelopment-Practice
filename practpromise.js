// console.log("assalamualaikum bhai");

// let hello = () => {
//     console.log("pasha muhammad");
// }

// setTimeout(hello,5000);

// setTimeout(()=>{
//     console.log("bas le itha sojana bhai");
// },10000);

// function meranaam(data){
// setTimeout(()=>{
//     console.log("jaldi sogaye tho fajr me udthe",data);
// },7000);
// }
// meranaam("hello");
// console.log("javid pasha");

// function sum(a,b){
//     console.log(a+b);
// }

// function calc(a,b,sumcallback){
//     sumcallback(a,b);
// }

// calc(1,2,(a,b)=>{
//     console.log(a+b);
// });


// const mul=(a,b)=>{
//     console.log(a*b);
// }

// const multi=(a,b,mulcallback)=>{
//     mulcallback(a,b);
// }

// multi(5,4,mul);

// multi(5,4,(a,b)=>{
//     console.log(a*b);
// })

// function getData(dataid,getNextData){
//    setTimeout(()=>{
//      console.log("data is : ",dataid);
//      if(getNextData){
//         getNextData();
//      }
//    },2000);
// }

// getData(1,()=>{
//     getData(2,()=>{
//         getData(3);
//     });
// });


// function div(a,b){
//     console.log(a/b);
// }

// function divchey(a,b,divramama){
//     divramama(a,b);
// }

// divchey(5,2,(a,b)=>{
//     console.log(a/b);
// });



// function getDatara(data,nextdata){
//     setTimeout(()=>{
//         console.log("data : ",data);
//         if(nextdata){
//             nextdata();
//         }
//     }, 5000);
// }

// getDatara(1,()=>{
//     console.log("getting data 2...");
//     getDatara(2,()=>{
//         console.log("getting data 3...");
//         getDatara(3,()=>{
//             console.log("getting data 4...");
//             getDatara(4);
//         });
//     });
// });



//promise ke bareme

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//     console.log("i am a promise");
//     // reject("failed");
//     resolve("success");
// });
// }

// let promise=getPromise();

// promise.then((msg)=>{
//     console.log("promise fullfilled",msg);
// });
// promise.catch((msg)=>{
//     console.log("rejected",msg);
// });

// function getDatara(data,nextdata){
//     return new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("data : ",data);
//         resolve("success");
//         if(nextdata){
//             nextdata();
//         }
//     }, 5000);
// });
// }
// let final=getDatara(233);

// let javid=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("kaam completed mama");
//     },3000);
// });


// javid.then((msg)=>{
//     console.log(msg);
// });

// function asyncfun(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("success");
//         },4000);
//     });
// }
// function asyncfun2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("success");
//         },4000);
//     });
// }

// function getDatarara(data){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data vachhindi : ",data);
//             resolve("success");
//         },2000);
//     });
// }

//promise chain

// getDatarara(1)
// .then((res)=>{
//     return getDatarara(2);
// })
// .then((res)=>{
//     return getDatarara(3);
// })
// .then((res)=>{
//     console.log(res);
// })

// console.log("fetching data1 ...");
// asyncfun().then((res)=>{
//     console.log(res);
//     console.log("fetching data2 ...");

//      asyncfun2().then((res)=>{
//      console.log(res);
//      });
// });









// console.log("fetching data1 ...");
// let p1=asyncfun();
// p1.then((res)=>{
//     console.log(res);
//     console.log("fetching data2 ...");

//      let p2=asyncfun2();
//      p2.then((res)=>{
//      console.log(res);
//      });
// });


// let p1=asyncfun();
// p1.then((res)=>{
//     console.log(res);
// });

// console.log("fetching data2 ...");
// let p2=asyncfun2();
// p2.then((res)=>{
//     console.log(res);
// });


async function hello(){
    console.log("hello")
}

function api(){
    return new Promise((resolve,reject)=>{
       setTimeout(()=>{
        console.log("weather data");
        resolve("success");
       },3000);
    });
}

async function getWeatherData(){
    await api();
    await api();
}
getWeatherData();

function getData(data){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data is : ",data);
        resolve("success");
    },4000);
    });
}

async function data(){
    await getData(1);
    console.log("getting data 2...");
    await getData(2);
    console.log("getting data 3...");
    await getData(3);
    console.log("getting data4...");
    await getData(4).then((res)=>{
        console.log(res);
    });
}

data();



















