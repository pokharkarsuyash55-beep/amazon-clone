// let product={
//     company:'mango',
//     product:'cotton tshirt',
//     size:'M',
//     fit:'slim',
//     price:500,
//     rating:{
//         stars:4.5,
//         reviews:1000
//     }
// };
// console.log(typeof product);
// console.log(product);
// let str=JSON.stringify(product);
// console.log(typeof str);
// console.log(str);

// let obj=JSON.parse(str);
// console.log(typeof obj);
// console.log(obj);

let product={
    company:'mango',
    product:'cotton tshirt',
    size:'M',
    fit:'slim',
    price:500,
    rating:{
        stars:4.5,
        reviews:1000
    }
};

localStorage.setItem('product', JSON.stringify(product));

console.log(localStorage.getItem('product'));

let productFromStorage=JSON.parse(localStorage.getItem('product'));
console.log(productFromStorage);

// localStorage.removeItem('product');
// localStorage.clear();