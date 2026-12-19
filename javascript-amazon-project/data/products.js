import { formatCurrency } from '../scripts/utils/money.js';

export let products = [];

export function getProduct(productId) {
    return products.find(product => product.id === productId);
}

class Product {
    id;
    image;
    name;
    rating;
    priceCents;

    constructor(productDetail) {
        this.id = productDetail.id;
        this.image = productDetail.image;
        this.name = productDetail.name;
        this.rating = productDetail.rating;
        this.priceCents = productDetail.priceCents;
    }

    getStarUrl() {
        return `images/ratings/rating-${this.rating.stars * 10}.png`;
    }

    getPrice() {
        return `$${formatCurrency(this.priceCents)}`;
    }

    extraInfoHTML() {
        return '';
    }
}

class Clothing extends Product {
    sizeChartLink;

    constructor(productDetail) {
        super(productDetail);
        this.sizeChartLink = productDetail.sizeChartLink;
    }

    extraInfoHTML() {
        return `
            <a href="${this.sizeChartLink}" target="_blank" rel="noopener noreferrer">
                Size Chart
            </a>
        `;
    }
}

function convertProducts(productsData) {
    return productsData.map(productDetail => {
        if (productDetail.type === 'clothing') {
            return new Clothing(productDetail);
        }

        return new Product(productDetail);
    });
}

export function loadProductsFetch() {
    return fetch('https://supersimplebackend.dev/products')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            return response.json();
        })
        .then(productsData => {
            products = convertProducts(productsData);
            console.log('load products');
        })
        .catch(error => {
            console.error('Unable to load products:', error);
            throw error;
        });
}

export function loadProducts(fun) {
    const xhr = new XMLHttpRequest();

    xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            try {
                products = convertProducts(JSON.parse(xhr.response));
                console.log('load products');
                fun();
            } catch (error) {
                console.error('Unable to process products:', error);
            }
        } else {
            console.error('Unable to load products:', xhr.status);
        }
    });

    xhr.addEventListener('error', () => {
        console.error('Network error while loading products.');
    });

    xhr.open('GET', 'https://supersimplebackend.dev/products');
    xhr.send();
}