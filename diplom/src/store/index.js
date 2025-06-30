import { configureStore } from "@reduxjs/toolkit";
import categoriesReducer from './features/categoriesSlice'
import productsReduser from './features/productsSlice'

const store = configureStore({
    reducer: {
        categories: categoriesReducer,
        products: productsReduser
    }
})

export default store;