let btn=document.querySelector("#myId1");
// btn.onclick = (evt)=>{
//     console.log("btn1 is clicked");
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY);
// }

// btn.addEventListener("click", (evt)=>{console.log("Handler1");});

// btn.addEventListener("click", (evt)=>{console.log("Handler2");});

// btn.addEventListener("click", (evt)=>{console.log("Handler3");});

const dblcli=(evt)=>{console.log("DblClick-Handler4");};
btn.addEventListener("dblclick", dblcli);

// btn.removeEventListener("dblclick", dblcli);


// btn.ondblclick = ()=>{
//     console.log("double clicked btn1");
// }

// btn.onmouseover = (evt)=>{
//     console.log("hovered");
//     console.log(evt);
// };

// btn.onclick = ()=>{
//     console.log("Handler2");
// }


// let div=document.querySelector("div");
// div.onmouseover = ()=>{
//     console.log("hovered on div");
//     let a=10;
//     a--;
//     console.log(a);
// }

