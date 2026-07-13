// function sum(a,b){
//     console.log(a+b);
// };

// function calculator(a,b,action){
//     action(a,b);
// };

// calculator(10,20,sum);

/* requirement - print data1 - 2s time gap - print data2 - 2s time gap - print data3 - 2s timegap - print data4 */
function getData(data, dataCallBack){
    setTimeout(()=>{
        console.log(data);
        if(dataCallBack){
            dataCallBack();
        }
    }, 2000);
}

// getData("data1", getData("data2")); //this type of callback will print data2 first and then data1

getData("data1", ()=>{
    getData("data2", ()=>{
        getData("data3", ()=>{
            getData("data4");
        })
    });
});   //this is called callback hell where nested call backs get complicated