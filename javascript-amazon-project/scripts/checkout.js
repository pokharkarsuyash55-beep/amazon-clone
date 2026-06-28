import { renderOrderSummery } from "./checkout/orederSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from "../data/products.js";
// import '../data/cart-class.js';
// import '../data/backend-practise.js';

loadProducts(()=>{
    renderOrderSummery();
    renderPaymentSummary();
});
