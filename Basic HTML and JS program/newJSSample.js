document.getElementById("demo1").innerHTML="This is dynamic text"
document.getElementById("demo2").innerHTML="Hello there!!"

document.getElementById("myBtn").onclick=dateDisplay;

function dateDisplay(){
document.getElementById("dateDis").innerHTML=Date()
}
