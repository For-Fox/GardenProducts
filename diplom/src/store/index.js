import { configureStore } from "@reduxjs/toolkit";
import discountReducer from './features/discountSlice'
import categoriesReducer from './features/categoriesSlice'
import productsReduser from './features/productsSlice'
import productsCategoryReducer from './features/productsCategorySlice'

const store = configureStore({
    reducer: {
        categories: categoriesReducer,
        discount: discountReducer,
        products: productsReduser,
        productsCategory: productsCategoryReducer
    }
})

export default store;