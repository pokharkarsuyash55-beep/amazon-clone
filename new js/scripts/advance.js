// let sum=function(n1,n2){
//     return n1+n2;
// };

// console.log(sum(4,5));

// let newsum=sum;
// console.log(newsum(4,5));

// let sumThreeNumbers=function(n1,n2,n3,sumTwoNumber){
//     let sum1=sumTwoNumber(n1,n2);
//     return sumTwoNumber(sum1,n3);
// }

// console.log(sumThreeNumbers(4,5,6,sum));

// console.log(sumThreeNumbers);
// console.log( typeof sumThreeNumbers);


let sum=function(n1,n2){
    return n1+n2;
};

// console.log(sum(4,5));

// let sum1=(n1,n2)=>{
//     return n1+n2;
// }
// console.log(sum1(4,6));

// let sum2=n1 =>  n1*n1;
// console.log(sum2(5));

let num=sum(4,5);

// let timerid=setTimeout(() => {
//     console.log(sum(4, 5));
// }, 2000);
// clearTimeout(timerid);

let intervalId=setInterval(() => {
    console.log(sum(4, 5));
},1000);

setTimeout(()=>{
    clearInterval(intervalId)
},5000);