const URL = "https://jsonplaceholder.typicode.com/posts/1";
let fact=document.querySelector("#fact");
let btn=document.querySelector("#btn");
// const getFacts = async () => {
//     console.log("getting data please wait...");
//     let response = await fetch(URL);
//     let data = await response.json();
//     console.log(data.body);  // ya data.title
//     fact.innerText=data.body;
// };

function getFacts(){
    fetch(URL)
    .then((response)=>{
        return response.json();
    })
    .then((data)=>{
        console.log(data);
        fact.innerText=data.body;
    });
}

btn.addEventListener('click',getFacts);
