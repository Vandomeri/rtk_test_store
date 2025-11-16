import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import ky from "ky"
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        const { products } = await ky('https://dummyjson.com/products').json()
        return products
    })



const productsSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        loading: false
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
            })
    }
})


export default productsSlice.reducer