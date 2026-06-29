export const oredrs=JSON.parse(localStorage.getItem('orders')) ||[];

export function addOrder(order){
    orders.unshift(order);

}

function saveToStorage(){
    localStorage.setItem('orders',JSON.stringify(orders));
}