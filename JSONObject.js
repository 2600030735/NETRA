let student = {
    name : "Khasim",
    Age : 20,
    Marks :99,
};
//JSON-Java Script object Notations
//conert The Java objects Into JSON Object
let jsondata = JSON.stringify(student);
console.log(typeof student);
console.log(jsondata);
//convert The JSON To Java
let parsedData = JSON.parse(jsondata);
console.log(parsedData);
console.log(typeof student);