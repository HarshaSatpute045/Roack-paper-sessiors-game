// console.log("one");
// console.log("two");
// console.log("three");


// function asyncfunc() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data 1");
//             resolve("success");
//         }, 4000);
//     });
// }

// console.log("fetching data 2..");

// let p1 = asyncfunc();
// p1.then((res) => {
//     console.log(res);
// });



const URL = "https://jsonplaceholder.typicode.com/posts";
        const factPara = document.querySelector("#fact");
        const btn = document.querySelector("#btn");

        const getFact = async () => {
            console.log("Getting data...");
            let response = await fetch(URL);
            let data = await response.json();
            console.log(data);
            factPara.innerText = data[2].body; // or title
        };

        btn.addEventListener("click", getFact);