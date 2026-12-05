import { createReducer, on } from "@ngrx/store";
import { Cart } from "../../../models/cart.model";
import { addItem, clearCart, removeItem } from "../actions/cart.action";

const initialState:Cart = {
    products: [],
    totalPrice: 0
}

export const cartReducer = createReducer(
    initialState,

    on(addItem, (state, action) => {
        // console.log(action.payload)
        let newCart: Cart = {
            products: state.products,
            totalPrice: state.totalPrice
        };

        let existingProduct = newCart.products.find(product => product.id == action.payload.id)
        if(existingProduct) {
            // console.log('check')
            newCart.products = newCart.products.map(product => {
                if(product.id == action.payload.id) {
                    // console.log('check')
                    return {...product, quantity: product.quantity + action.payload.quantity}
                }
                else
                    return product
            })
        }
        else {
            newCart.products = [...newCart.products, action.payload]
        }

        // console.log('check')
        newCart.totalPrice += action.payload.price * action.payload.quantity
        // console.log(newCart)
        return newCart
    }),

    on(removeItem, (state, action) => {
        let newCart:Cart = {
            products: state.products,
            totalPrice: state.totalPrice
        }

        let deleteProduct = newCart.products.find(item => item.id === action.payload.id)

        if(deleteProduct) {
            if(action.payload.quantity >= deleteProduct.quantity) {
                newCart.products = newCart.products.filter(item => item.id !== action.payload.id)
                newCart.totalPrice -= deleteProduct.quantity * deleteProduct.price
                console.log(newCart)
            }
            else {
                newCart.products = newCart.products.map(item => {
                    if(item.id === action.payload.id) {
                        return {
                            ...item,
                            quantity: item.quantity - action.payload.quantity
                        }
                    }
                    else {
                        return item
                    }
                })
                newCart.totalPrice -= action.payload.price * action.payload.quantity
            }
        }
        
        return newCart
    }),

    on(clearCart, (state) => {
        return {
            products: [],
            totalPrice: 0
        }
    })
)