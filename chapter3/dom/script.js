// console.log("hello");
// alert("apna college")

// console.log(document.body);
// console.dir(document.body);

//dom ka use kr rhe h ab
//  let heading=document.getElementById("heading");
//  console.log(heading);

//  let headingClass=document.getElementsByClassName("heading-class");
//  console.dir(headingClass);
//  console.log(headingClass);


// let paras=document.getElementsByTagName("p");
//     console.log(paras);

//  let div=document.querySelector("div");
//  console.log(div);

// let heading=document.querySelector("new heading");
// console.log(heading);

// practiceq-1 ka answer h ye
// let h2=document.querySelector("h2");
//     console.log(h2);
//     console.dir(h2.innerText);
//     h2.innerText=h2.innerText+ " from apna college students";

let divs=document.querySelectorAll(".box");

let idx=1;
for(div of divs)
{
    div.innerText=`new unique value ${idx}`;
    idx++;
}


// divs[0].innerText="new unique value1";
// divs[1].innerText="new unique value2";
// divs[2].innerText="new unique value3";

