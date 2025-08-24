// const arrowsum=(a,b)=>{
//     console.log(a+b);
// }

// //multiplicatinn function
// function mul(a,b)
// {
//     return a*b;
// }
// const arrowMul=(a,b)=>{
//     return a*b;
// }


// function countVowels(str)
// {
//     let count=0;
//     for(const char of str)
//     {
//         if(char=="a"||char=="e"||char=="i"||char=="o"||char=="u")
        
//     {
// count++;
//     }
//     }
//     console.log("count");
// }

//for each loop in the array

// let arr=[1,2,3,4,5];
// arr.forEach((val)=>{
//     console.log(val);
// });


//filter in array method
// let arr=[1,2,3,4,5,6,7];
// let evenArr=arr.filter((val)=>{
//     return val%2==0;

// });
// console.log(evenArr);


//user se input lena h hmko isme 
let n=prompt("enter a number");
let arr=[];
for(let i=0;i<=n;i++)
{
    arr[i-1]=i;

}
console.log(arr);

let sum=arr.reduce((res,curr)=>{
    return res+curr;
});
console.log("sum of array is",+sum);