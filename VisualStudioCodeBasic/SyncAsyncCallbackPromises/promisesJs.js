// let promise = ()=>{
//     return new Promise((resolve, reject)=>{
//         console.log("inside promise");
//         resolve("promise resolved");
//     // reject(123);
//     });
// }
// let getProm = promise();
// console.log(getProm);
// getProm.then((res)=>{console.log("sucess! "+res)});
// getProm.catch((err)=>{console.log("rejected "+err)});

//------------------------------------------------------------------------------------------

// function getData(data, dataCallBack){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log(data);
//         resolve("sucess!");
//         if(dataCallBack){
//             dataCallBack();
//         }
//     }, 2000);
//     })   
// }

// getData("Data1").then((res)=>{
//     getData("Data2").then((res)=>{
//         getData("Data3").then((res)=>{
//             getData("Data4").then((res)=>{
//                 console.log(res);
//             })
//         });
//     });
// });

// let promise1 = getData("123");
// console.log(promise1);
// setTimeout(()=>{console.log(promise1);},6000);

//---------------------------------Aync-await---------------------------------------------------------
function getData(data){
    return new Promise((resovle, reject)=>{
        setTimeout(()=>{
            console.log(data);
            resovle("success!");
        },2000);
    });
}

async function getAllData(){
    await getData("data1");
    await getData("data2");
    await getData("data3");
    await getData("data4");
}

getAllData();