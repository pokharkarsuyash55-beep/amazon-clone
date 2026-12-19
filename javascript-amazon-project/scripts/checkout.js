import { renderOrderSummery } from "./checkout/orederSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

async function loadPage() {
    try {
        await loadProductsFetch();

        await new Promise((resolve, reject) => {
            loadCart(() => {
                resolve();
            });
        });

        renderOrderSummery();
        renderPaymentSummary();

    } catch (error) {
        console.error('Unexpected error. Please try again later.', error);
    }
}

loadPage();
