let modeBtn=document.querySelector("#mode");
let currMode="light";
let body=document.querySelector("body");

// modeBtn.addEventListener("click", ()=>{
//     if(currMode==="light"){
//         currMode="dark";
//         body.style.backgroundColor="black";  //these lines can be written in css file by adding it as a class
//         body.style.color="white";
//     }
//     else{
//         currMode="light";
//         body.style.backgroundColor="white";
//         body.style.color="black";
//     };
//     // console.log("current mode: $('currMode')");
//     console.log(currMode);
// });

//to add class -> node.classList.add("className");

modeBtn.addEventListener("click", ()=>{
    if(currMode==="light"){
        currMode="dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currMode="light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(document.querySelector("body"));
});