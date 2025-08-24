

// let btn1 = document.querySelector("#btn1");

// btn1.onclick = () => {
//     console.log("button was clicked");
//     let a = 25;
//     a++;
//     console.log(a);
// };



// let modeBtn=document.querySelector("#mode");
// modeBtn.addEventListener("click",()=>{
//     console.log("you are trying to console mode");
// })



// let modeBtn=document.querySelector("#mode");
// let currMode="light";
// modeBtn.addEventListener("click",()=>{

//     if(currMode==="light")
//     {
//         currMode="dark";
//         document.querySelector("body").style.backgroundColor="back";
//     }
//     else
//     {
//         document.querySelector("body").style.backgroundColor="white";
//     }
//     console.log(currMode);
// })





//     let modeBtn = document.querySelector("#mode");
// let body = document.querySelector("body");
// let currMode = "light";

// modeBtn.addEventListener("click", () => {
//     if (currMode === "light") {
//         currMode = "dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
//     } else {
//         currMode = "light";
//         body.classList.add("light");
//         body.classList.remove("dark");
//     }
//     console.log(currMode);
// });



// let box=document.querySelector("#box");
// box.addEventListener("mouseover",()=>{
// console.log("you are in the box");
// box.classList.toggle("active");
// if(box.classList.contains("active"))
// {
//     box.style.backgroundColor="red";
// }
// else{
//     box.style.backgroundColor="blue";
// }
// });



let box = document.querySelector("#box");

box.addEventListener("mouseover", () => {
    console.log("Mouse entered the box");
    box.style.backgroundColor = "red";
});

box.addEventListener("mouseout", () => {
    console.log("Mouse left the box");
    box.style.backgroundColor = "blue";
});
