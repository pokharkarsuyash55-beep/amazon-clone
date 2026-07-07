/*
let obj={
    company:'mango',
    product:'cotton tshirt',
    price:500,
}

// // console.log(obj);
// // console.log(obj.company);
// // console.log(obj.product);
// // console.log(`RS.${obj.price}`);
// // obj.company='apple';
// // console.log(obj);

// // console.log(obj['company']);
// // console.log(obj['product']);
// // console.log(`RS.${obj['price']}`);

console.log(obj);
delete obj.company;
console.log(obj);
*/

// let obj={
//     company:'mango',
//     product:'cotton tshirt',
//     price:500,
//     displayPrice:function(){
//         console.log(`Price of the ${this.product} is RS.${this.price}`);
//     }
// };
// obj.displayPrice();

// Object reference
// let a=5;
// let b=a;

// console.log(`a=${a}, b=${b}`);
// a=10;
// console.log(`a=${a}, b=${b}`);

// let x={num:5};
// let y=x;
// console.log(`x.num=${x.num}, y.num=${y.num}`);
// x.num=10;
// console.log(`x.num=${x.num}, y.num=${y.num}`);

// let obj={pop:'iujh'};
// let obj1={pop:'iujh'};
// console.log(obj==obj1);
// console.log(obj===obj1);

// destructuring
let obj={
    company:'mango',
    product:'cotton tshirt',
    price:500,
}

let {company, product, price}=obj;
console.log(company);
console.log(product);
console.log(price);

let product1={
    size:'M',
    name:'tshirt',
    fit:'slim',  
    'delivery-time':'2 days',
}

// let copyProduct=product1;
// console.log(product1);
// copyProduct.size='L';
// console.log(product1);
// copyProduct.name='shirt';
// console.log(product1);
console.log(product1['delivery-time']);

let obj2={
    message:"Good job",
    status:"completed",
};
console.log(obj2);
let{message, status}=obj2;
console.log(message);
console.log(status);

function isIdenticalProducts(productA, productB){
    if(typeof productA !== 'object' || typeof productB !== 'object' || productA === null || productB === null){
       console.warn('One or both of the inputs are not objects or are null.');
       return false;
    }
    
    if(productA==productB){
        return true;
    }

    if(productA.name === productB.name && productA.size === productB.size && productA.fit === productB.fit){
        return true;
    }else{
        return false;
    }
}
productA={size:'M', name:'tshirt', fit:'slim'};
productB={size:'M', name:'tshirt', fit:'slim'};
console.log(isIdenticalProducts(productA, productB));
productC={size:'L', name:'tshirt', fit:'slim'};
console.log(isIdenticalProducts(productA, productC));
console.log(isIdenticalProducts(productA, ''));
console.log(isIdenticalProducts(productA, productA));