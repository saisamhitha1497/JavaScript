let url = "https://openlibrary.org/search.json";

const getData = async ()=>{
    console.log("getting details....");
    let response= await fetch(url);
    console.log(response);
};

getData();