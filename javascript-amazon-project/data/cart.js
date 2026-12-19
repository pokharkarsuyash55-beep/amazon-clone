export let cart;

loadFromStorage();

export function loadFromStorage() {
  const storedCart = localStorage.getItem('cart');

  try {
    cart = storedCart ? JSON.parse(storedCart) : null;
  } catch {
    cart = null;
  }

  if (!Array.isArray(cart)) {
    cart = [
      {
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      },
      {
        productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionId: '2'
      }
    ];

    saveToStorage();
  }
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId) {
  const matchingItem = cart.find(
    cartItem => productId === cartItem.productId
  );

  if (matchingItem) {
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
}

export function removeFromCart(productId) {
  cart = cart.filter(
    cartItem => cartItem.productId !== productId
  );

  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  const matchingItem = cart.find(
    cartItem => productId === cartItem.productId
  );

  if (matchingItem) {
    matchingItem.deliveryOptionId = deliveryOptionId;
    saveToStorage();
  }
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      console.log(xhr.response);
      fun();
    } else {
      console.error('Failed to load cart:', xhr.status);
    }
  });

  xhr.addEventListener('error', () => {
    console.error('Network error while loading cart.');
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}
