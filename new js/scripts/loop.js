// let a=1;
// while(a<=10){
//     console.log(a);
//     a++;
// }
// console.log('final value: '+a);

// let num=0;
// while(num<1){
//     console.log(num);
//     num=Math.random()*2;
// }
// console.log('final value: '+num);

// let num=0;
// do{
//     console.log(num);
//     num++;
// }while(num<5);

// do{
//     console.log(num);
//     num++;
// }while(num>5);

// let n=0;
// for (n;n<=5;n++){
//     console.log(n);
// }

// let arr=[4,5,6,5,6,88,65,25,-6,8,-7]
// for (let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// let arr=[3,6,7,9,4];
// let sum=0;
// for (let i=0;i<arr.length;i++){
//     sum+=arr[i];
// }
// console.log(`sum: ${sum}`);

// let square=[];
// for (let i=0;i<arr.length;i++){
//     square.push(arr[i]*arr[i]);
// }
// console.log(square);

// for(let i=0;i<50;i++){
//     console.log(i);
//     if(i===34){
//         break;
//     }
// }

// for(let i=1;i<=10;i++){
//     if(i===5){
//         continue;
//     }
//     console.log(i);
// }

// function isPrime(num){
//     for(let i=2;i<num;i++){
//         if(num%i===0){
//             return false;
//         }
//     }
//     return true;
// }
// let num=2;
// let count=0;
// while(true){
//     if (isPrime(num)){
//         console.log(num);
//         count++; 
//         if(count>=5){
//             break;
//         }
//     }
//     num++;
// }

// for(let i=10 ;i>0;i--){
//     console.log(i);
// }
// for(let i=0 ;i<10;i++){
//     console.log(10-i);
// }

// let num=[1,-6,5,7,-98];
// for(let i=0;i<num.length;i++){
//     if(num[i]>0){
//         console.log(num[i]);
//     }
// }

// let arr=[3,5,7,9];
// for (let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// arr.forEach((num)=>{
//     console.log(num);
// });

// let arr1=[1,2,3,4,5];
// let square=arr1.map((num)=>{
//     return num*num;
// });
// console.log(square);

// let multiply=(num1,num2)=>{
//     return num1*num2;
// }

// console.log(multiply(4,5));

// let add = () => {
//     return 4 + 5;
// };

// function runTwice(fun) {
//     return [fun(), fun()];
// }

// console.log(runTwice(add));

// let button=document.querySelector('.sub-button');
// button.addEventListener('click',()=>{
//     setTimeout(doubleSize,2000);
// })
// function doubleSize(){
//     let button=document.querySelector('.sub-button');

//     button.classList.add('size-double');
// }

let arr=[1,2,3,4,5,6,7];
let sum=0;
arr.forEach((num)=>{
    sum+=num;
});
console.log(sum);

let square=arr.map((num)=>{
    return num*num;
})
console.log(square);