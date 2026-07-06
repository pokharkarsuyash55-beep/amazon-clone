// console.log('checking you can drive')
// let age=21
// if(age>=18){
//     console.log('you can drive');
// } else {
//     console.log('you cannot drive');
// }

// let age=Math.floor(Math.random()*100)
// let gender=prompt('Enter your gender (male/female): ');
// let finalDiscount;

// if(gender.toLowerCase() === 'female'){
//     if(age<=5){
//         finalDiscount=100;
//     }else{
//         finalDiscount=50;
//     }

// }else{
//     if(age<=5){
//         finalDiscount=100;
//     }else if(age<=8){
//         finalDiscount=50;
//     }else if(age>=65){
//         finalDiscount=30;
//     }else{
//         finalDiscount=0;
//     }
// }    

// console.log(`Age: ${age}, Gender: ${gender}, Final Discount: ${finalDiscount}%`);

let num = Math.floor(Math.random()*100);
function numberCheck(num){
    if (num%2===0){
        console.log(`${num} is even`);
    }else{
        console.log(`${num} is odd`);
    }
}
numberCheck(num);

function largeNumber(num1,num2){
    console.log(`Number 1: ${num1}, Number 2: ${num2}`);
    if(num1>num2){
        console.log(`${num1} is larger than ${num2}`);
    }else if(num1<num2){
        console.log(`${num2} is larger than ${num1}`);
    }else{
        console.log(`${num1} and ${num2} are equal`);
    }   
}

let num1=Math.floor(Math.random()*100);
let num2=Math.floor(Math.random()*100);
largeNumber(num1,num2);

function covertToFahrenheit(celsius){
    let fahrenheit=(celsius*9/5)+32;
    console.log(`${celsius}°C is equal to ${fahrenheit}°F`);
}

let celsius=Math.floor(Math.random()*100);
covertToFahrenheit(celsius);