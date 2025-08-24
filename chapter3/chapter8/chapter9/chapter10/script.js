// class Toyotacar{
//     start()
//     {
//         console.log("start");
//     }
//     stop(){

//     console.log("stop");

//     }
// }
// let fortuner=new Toyotacar();
// let lexus=new Toyotacar();


//inhertiance ka program 
// class Person {
//     constructor() {
//         this.species = "homo species";
//     }
//     eat() {
//         console.log("eat");
//     }
//     sleep() {
//         console.log("sleep");
//     }
//     work() {
//         console.log("do something");
//     }
// }

// class Engineer extends Person {
//     work() {
//         console.log("solve problem, build something");
//     }
// }

// class Doctor extends Person {
//     work() {
//         console.log("treat patients");
//     }
// }

// let sharadhaObj = new Engineer();
// sharadhaObj.work();  // Output: solve problem, build something



///practice q-1 you are creatig a website for your college creates a  class user with 2 properties name and email ,it also has a method cale dviewData()  that allows user to view websote data.


let DATA="Secret Information";
class user{
    constructor (name,email){
        this.name=name;
        this.email=email;

    }
    viewData()
    {
        console.log("Data=",DATA);
    }
}
let student1=new user ("sharadha","shradha@gmail.com");
let student2=new user("aman","aman@gmail.com");;
let student3=new user("dean","dean@gmail.com");
