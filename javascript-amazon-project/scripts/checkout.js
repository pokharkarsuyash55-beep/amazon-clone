import { renderOrderSummery } from "./checkout/orederSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-class.js';
// import '../data/backend-practise.js';

Promise.all([
    new Promise ((resolve)=>{
    loadProducts(()=>{
        resolve('value1');
    });
    }),
    new Promise((resolve)=>{
        loadCart(()=>{
            resolve();
        });
    })

]).then((values)=>{
    console.log(values);
    renderOrderSummery();
    renderPaymentSummary();
});

/*
new Promise ((resolve)=>{
    loadProducts(()=>{
        resolve('value1');
    });

}).then((value)=>{
    console.log(value);

    return new Promise((resolve)=>{
        loadCart(()=>{
            resolve();
        });
    });

}).then(()=>{
    renderOrderSummery();
    renderPaymentSummary();
});
*/

/*
loadProducts(()=>{
    loadCart(()=>{
        renderOrderSummery();
        renderPaymentSummary();
    });
});
*/