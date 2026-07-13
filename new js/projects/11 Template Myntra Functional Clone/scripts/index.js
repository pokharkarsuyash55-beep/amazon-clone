

// let item={
//     item_image:"images/1.jpg",
//     rating:{
//         stars:4.5,
//         numberOfReview:1400
//     },
//     company_name:'Carlton London',
//     item_name:'Rodium-plated CZ Floral studs',
//     current_price:606,
//     original_price:1045,
//     discount:42
// }
let bagItems=[];

onLoad();

function onLoad(){
   let bagItemsStr= localStorage.getItem('bagItems');
   bagItems=bagItemsStr? JSON.parse(bagItemsStr):[];
    displayItems();
    displayBagIcon();

}


function addToBag(itemID){
    bagItems.push(itemID);
    localStorage.setItem('bagItems',JSON.stringify(bagItems));
    displayBagIcon();
}

function displayBagIcon(){
    let bagCount=document.querySelector('.bag_item_count');
    if(bagItems.length>0){
        bagCount.style.visibility = 'visible';
        bagCount.innerText=bagItems.length;
    }else{
        bagCount.style.visibility = 'hidden';
    }
}

function displayItems(){
    let itemContainerElement=document.querySelector('.items-container');

    if (!itemContainerElement){
        return;
    }
    let innerHTML = "";
    items.forEach(item => {
        innerHTML += `
            <div class="item-container">
                <img class="item-image" src="${item.image}" alt="item image">
    
                <div class="rating">
                    ${item.rating.stars} ⭐ | ${item.rating.count}
                </div>
    
                <div class="company-name">${item.company}</div>
    
                <div class="item-name">${item.item_name}</div>
    
                <div class="price">
                    <span class="current-price">Rs ${item.current_price}</span>
                    <span class="original-price">Rs ${item.original_price}</span>
                    <span class="discount">(${item.discount}% OFF)</span>
                </div>
    
                <button class="btn-add-bag" onclick="addToBag(${item.id});">Add to Bag</button>
            </div>
        `;
    });
    
    itemContainerElement.innerHTML = innerHTML;
}

    