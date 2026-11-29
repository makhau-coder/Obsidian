export function saveCart(items) {
    localStorage.setItem("cart", JSON.stringify(items));
}

export function getItemsFromCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

export function removeItem(item) {
    const cart = getItemsFromCart();
    const updatedCart = cart.filter((i)=> 
        i.item_id!==item.item_id
    )
    saveCart(updatedCart);
}

export function reduceQuantityOfItem(item) {
    const cart = getItemsFromCart();
    const tempCart = cart.map(
        (i)=> {
            if(i.item_id===item.item_id) {
                return {
                    ...i,
                    quantity:i.quantity-1
                }
            }
            return i
        }
    ).filter(
        (i)=>i.quantity>0
    )
    saveCart(tempCart);
}

export function increaseQuantityOfItem(item) {
    const cart = getItemsFromCart();
    const tempCart = cart.map(
        (i)=> {
            if(i.item_id===item.item_id) {
                return {
                    ...i,
                    quantity:i.quantity+1
                }
            }
            return i
        }
    )
    saveCart(tempCart);
}

export function clearCart() {
    localStorage.removeItem("cart");
}

export function addToCart(item) {
    const cart = getItemsFromCart();
    const existing=cart.find(
        (i) => i.item_id === item.item_id
    )   
    if(existing) existing.quantity++;
    else cart.push({
        ...item,
        quantity:1
    }) 
    saveCart(cart);
}