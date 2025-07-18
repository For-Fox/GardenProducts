import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cart: [],
    },
    reducers: {
        addProductsToCart: (state, action) => {
            const productInCart = state.cart.find(item => item.id === action.payload.id);
            const quantityToAdd = action.payload.count || 1;
            if (productInCart) {
                productInCart.count += quantityToAdd;
            }
            else {
                state.cart.push({
                    ...action.payload,
                    count: quantityToAdd,

                    // Сохраняем discont_price только если он был передан
                    ...(action.payload.discont_price && {
                        discont_price: action.payload.discont_price
                    })
                })}
            },
            incrementCart: (state, action) => {
                const item = state.cart.find(p => p.id === action.payload)
                if (item) item.count += 1
            },
                decrementCart: (state, action) => {
                    const item = state.cart.find(p => p.id === action.payload)
                    if (item && item.count > 1) item.count -= 1
                },
                    removeCart: (state, action) => {
                        state.cart = state.cart.filter(p => p.id !== action.payload)
                    },
                        clearCart: (state) => {
                            state.cart = []
                        }
        }
    })

export const { addProductsToCart, incrementCart, decrementCart, removeCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;