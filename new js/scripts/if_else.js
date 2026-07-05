// console.log('checking you can drive')
// let age=21
// if(age>=18){
//     console.log('you can drive');
// } else {
//     console.log('you cannot drive');
// }

let age=Math.floor(Math.random()*100)
let gender=prompt('Enter your gender (male/female): ');
let finalDiscount;

if(gender.toLowerCase() === 'female'){
    if(age<=5){
        finalDiscount=100;
    }else{
        finalDiscount=50;
    }

}else{
    if(age<=5){
        finalDiscount=100;
    }else if(age<=8){
        finalDiscount=50;
    }else if(age>=65){
        finalDiscount=30;
    }else{
        finalDiscount=0;
    }
}    

console.log(`Age: ${age}, Gender: ${gender}, Final Discount: ${finalDiscount}%`);