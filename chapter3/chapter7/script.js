// // let para=document.querySelector("p");
// // console.log(para.getAttribute("class"));

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.innerText="hello..!";

//isse new heading create hogi or text add hoga bina html me code likhe
// let newBtn=document.createElement("button");
// newBtn.innerText="click me";
// console.log(newBtn);

// let div=document.querySelector("div");
// div.append(newBtn);


// let p=document.querySelector("p");
// p.after(newBtn);

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i> Hii, i am new </i>";
// document.querySelector("body").prepend(newHeading);


// q-1 practice question 
let newBtn=document.createElement("button");
newBtn.innerText="click me";

newBtn.style.color="white";
newBtn.style.backgroundColor="red";
document.querySelector("body").prepend(newBtn);