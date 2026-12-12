let studentName:String="Puneeth";
let age:number=22;
let isStudent:boolean=true;
let subjects : string[] = ["html","css","JavaScript"];
let details:any="Computer Science ";
console.log("Name : ",studentName);
console.log("Age : ",age);
console.log("Student : ",isStudent);
console.log(subjects);
let studentid:number | string;
studentid=101;
console.log(studentid);
studentid ="CSE101";
console.log(studentid);

type Student ={
    name:string;
    age:number;
    department:string;
};
let s1 :Student ={
    name:"Ravi",
    age:21,
    department:"CSE",
};
console.log(s1);
//Arrow function
function add(a:number,b:number):number{
    return a+b;
}
let result : number = add(10,20);
console.log("Addition : ",result);


let multiply = (a: number, b: number): number => a * b;
console.log(multiply(5, 4));
//optional properties
interface Employee{
    id:number;
    name:string;
    salary?:number;
}
let emp1:Employee={
    id: 101,
    name: "khasim",
};
let emp2:Employee={
    id:102,
    name:"puneeth",
    salary:900000000
};
console.log(emp1);
console.log(emp2);
//enums - collection of named contents
enum Friends{
    Puneeth,
    aman,
    abdul,
    stephen,
    bhargav,
    puneethbestfriendshoaib,
    vishnu,
}
let today:Friends = Friends.Puneeth;