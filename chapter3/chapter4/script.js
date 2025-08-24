// let items=[250,645,300,900,50];
// let i=0;
// for(let val of items)
// {
//     // console.log(`value at index${i}=${val}`);
//     let  offer =val/10;
//     items[i]=items[i]-offer;
//     console.log(`value after offer=${items[i]}`);
//     i++;
// }


// for(let i=0;i<items.length;i++)
// {
//     let offer=items[i]/10;
//     items[i]-=offer;

// }
// console.log(items);

// let foodItems=["potao","tomato","onion","litchi","apple"];


// let foodItems=["potato","apple","litchi","tomato"];
// console.log(foodItems);
// let deletedItem=foodItems.pop();
// console.log(foodItems);
// console.log("delted",deletedItem);


//2 array ko concate krna 
// let marvelHeroes=["thore","spiderman","ironman"];
// let dcHeroes=["supernam","batman"];

// let heroes=marvelHeroes.concat(dcHeroes);
// console.log(heroes);


//ye slice k example h slce ka mtlb h ki aapko jiten items chiaye ye utne itesms dega
// let marvelHeroes=["thore","spiderman","ironma","antman","krish"];
// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(1,3));

//splice ka mtlb h ki aapko jitne itesms chiye uten items dega or uske bad wale itesm deltet kr dega
// let arr=[1,2,3,4,5,6,7];
// arr.splice(2,2,101,102);


//practice question2
// let arr=["bloomberg","microsoft","uber","google","ibm","netflix"];
// // arr.slice(1,5);
// arr.splice(2,1,"ola");
// console.log(arr)


//add amazon at the end
let arr=["bloomberg","microsoft","uber","google","ibm","netflix"];
arr.splice(6,"amazon");
console.log(arr);