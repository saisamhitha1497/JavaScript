// const student = {
//     name: "Samhitha",
//     id: "001",
//     marks: "100",
//     printMarks: function() {
//         console.log("Marks: ", this.marks);  //student.marks
//     },
// };

// console.log(student);
// console.log(student.id);
// console.log(student.printMarks());

//prototype
const employee={
    calTax(){
        console.log("Tax is 10%");
    },
    calRating(){
        console.log("A rating");
    },
};

const emp1={
    salary: 1600000,
    calTax(){
        console.log("Emp1 tax is 20%");
    },
};

emp1.__proto__=employee;  //linking prototype of obj2(emp1) with obj1(employee)
console.log(emp1);  //prototype of this will have the functions defined in employee obj