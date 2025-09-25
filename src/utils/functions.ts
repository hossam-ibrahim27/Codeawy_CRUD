import type { IProduct } from "../interfaces";

export const productIsExist = (cartItems: IProduct[], product: IProduct) => {

    const itemExist = cartItems.find(item => item.id === product.id);
    if (itemExist) {
        return cartItems.map((item => item.id === product.id ?
            { ...item, quantity: item.quantity + 1 } : item
        ))
    }
    return [...cartItems, { ...product, quantity: 1 }]
}