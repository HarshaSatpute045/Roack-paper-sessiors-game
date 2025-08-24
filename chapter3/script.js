// for(let i=0;i<4;i++)
// {
//     console.log("Apna college");
// }


//for of loop legega
// let str="ApnaCollege";
// for(let i of str)
// {
//     console.log("i=",i);
// }

//Q.s print all even number from 0 to 100
// for(let num=0;num<=100;num++)
// {
//     if(num%2==0)//even no.
//     console.log("num=",num);
// }

// // for odd number'
// for(let num=0;num<=100;num++)
// {
//     if(num%2!=0)
//     {
//         console.log("num=",num);
//     }
// }

//practice Q-2
// let gameNumber=25;
// let userName=prompt("Guess the game  no:");
// while(userNum!=gameNum)

//     {
//         userNum=prompt("you entered wrong number,guess again:")
//     }
//     console.log("congrats,you enteed the right number");

// let obj={
//     item:"pen",
//     price:10
// };
// let output=`The cost of ${obj.item} is ${obj.price}rupees`;
// console.log(output)

//templet literal
// let  specialstring=`This is a templet literal ${1+2+3}`;
// console.log(specialstring);



// ek string create krna h jiske starting me @ ho to full name and then last me uski length bhi count hp
let fullName=prompt("enter your full name without space:");

let userName="@"+fullName+fullName.length;
console.log(userName);