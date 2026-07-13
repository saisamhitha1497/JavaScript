// console.log(x);
// var x;
// var x=5.8;
// console.log(x);
// var x=10;
// console.log(x);
// x=20;
// console.log(x);

// // console.log(y);
// let y;
// // let y=10;
// console.log(y);
// y=15;
// console.log(y);

// const z=25;
// console.log(z);
// // const z=30;
// // console.log(z);
// // z=30;
// // console.log(z);

// // Data Types in JavaScript
// let a=10; // number
// console.log(typeof(a));
// let b=3.14; // number
// console.log(typeof(b));
// var c="Hello"; // string
// console.log(typeof(c));
// let d=true; // boolean
// console.log(typeof(d));
// let e=null; // object
// console.log(typeof(e));
// let f; // undefined
// console.log(typeof(f));
// const g={name:"John", age:30}; // object
// console.log(typeof(g));
// let h=[1,2,3]; // object
// console.log(typeof(h));

// let foodItems=["paneer", "makhana", "chocolate", "apple"];
// console.log(foodItems);
// console.log(typeof(foodItems));
// console.log(typeof(foodItems[2]));

// foodItems.push("mango");
// console.log(foodItems);
// foodItems.push(1);
// console.log('foodItems: ', foodItems);
// foodItems.pop();
// console.log(foodItems);

// console.log('foodItems as string: ', foodItems.toString());
// console.log('Length of foodItems as string: ', foodItems.toString().length);
// console.log('------------------------------');
// let arr = [1,2,3,4,5];
// arr.forEach((val,idx,arr)=>{
//     console.log(val);
//     console.log(idx);
//     console.log(arr);
// });


// let ele1=document.getElementsByClassName("myClass");
// console.log(ele1);
// console.dir(ele1);

// let ele2=document.getElementById("myId1");
// console.log(ele2);
// console.dir(ele2);

// let ele3=document.getElementsByTagName("p");
// console.log(ele3);

// let ele4=document.querySelector("#myId2");
// console.log(ele4);

// let ele5=document.querySelector(".myClass");
// console.log(ele5);

// let ele6=document.querySelector("p");
// console.log(ele6);

// let ele7=document.querySelectorAll(".myClass");
// console.log(ele7);

// let ele8=document.getElementById("myId1").tagName;
// console.log(ele8);

// let ele9=document.querySelector("#myId1");
// console.log(ele9.tagName);
// console.log(ele9.innerText);
// console.log(ele9.innerHTML);
// console.log(ele9.textContent);

// let ele10=document.querySelector(".myClass");
// console.log(ele10);
// ele10.innerText=ele10.innerText+" from Sam";
// console.log(ele10);

let div=document.querySelector("#myId1");
let newEle = document.createElement("p");
newEle.innerText="new para created dynamically";
newEle.style.backgroundColor="#e6c5f1";

// div.append(newEle);
// div.prepend(newEle);
// div.before(newEle);
// div.after(newEle);
// div.remove(newEle);

div.appendChild(newEle);