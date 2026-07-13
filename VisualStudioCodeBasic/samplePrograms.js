console.log('********Print greatest number among 3 numbers********');
let a=10, b=20, c=30;
let greatest;
if(a>b && a>c){
    greatest=a;
}
else if(b>a && b>c){
    greatest=b;
}
else{
    greatest=c;
}
console.log('Greatest number: ',greatest);

console.log('********Print count of vowels in given string********');
function countVowels(s1){
    count=0;
    for(let i=0;i<s1.length;i++){
        if(s1.charAt(i)=='a' || s1.charAt(i)=='e' || s1.charAt(i)=='i' || s1.charAt(i)=='o' || s1.charAt(i)=='u'){
            count++;
        }
    }
    // console.log('Count of vowels:',count);
    return count;
}

const vowelsCount=countVowels('hello world');
console.log(vowelsCount);

console.log('********Print count of vowels in given string using arrow function********');
const countVow=(s2)=>{
    count=0;
    for(let i=0;i<s2.length;i++){
        if(s2.charAt(i)=='a' || s2.charAt(i)=='e' || s2.charAt(i)=='i' || s2.charAt(i)=='o' || s2.charAt(i)=='u'){
            count++;
        }
    }
    console.log('Count of vowels:',count);
    // return count;
}

// console.log(countVow("aeiou"));
countVow("aeiou");

console.log('********Print the square of each number using for each method********');
let arr1=[1,2,3,4,5];
let arr2=[];
arr1.forEach((i)=>{
    arr2.push(i*i);
});
console.log(arr2);

console.log('********Print the square of each number using map********');
let arr5 = [1,2,3,4,5];
let arr6=arr5.map((i)=> { i*i});
console.log(arr6);
// console.log(arr5.map((i)=> {return i*i}));

console.log('********Filter method-filter only even numbers********');
arr3 = [1,2,3,4,5,6];
let arr4 = arr3.filter((val)=>
    {return val%2==0}
);
console.log(arr4);

console.log('********Reduce method-sum of all numbers in array********');
arr7  = [1,2,3,4];
let arr8 = arr7.reduce((prev, curr)=> {return prev+curr});
console.log(arr8);

console.log('********Reduce method-greatest of all numbers in array********');
let arr9=[5,6,2,3,8,11];
let arr10=arr9.reduce((prev, curr)=>{
    return prev > curr ? prev : curr;
});
console.log(arr10);