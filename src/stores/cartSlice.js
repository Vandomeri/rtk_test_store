import { createSlice } from "@reduxjs/toolkit";





const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload
            const productInStoreIndex = state.findIndex(item => item.id === product.id)

            if (productInStoreIndex === -1) {
                state.push({ ...product, quantity: 1 })
            } else {
                state[productInStoreIndex].quantity++
            }
        }
    }
})

export const { addToCart } = cartSlice.actions
export default cartSlice.reducer