import { configureStore } from "@reduxjs/toolkit";
<<<<<<< HEAD
import categoriesReducer from './features/categoriesSlice';
import discountReducer from './features/discountSlice'
=======
import categoriesReducer from './features/categoriesSlice'
import productsReduser from './features/productsSlice'
>>>>>>> 213913b33e4233044e0a0cc283799eda61534e9e

const store = configureStore({
    reducer: {
        categories: categoriesReducer,
<<<<<<< HEAD
        discount: discountReducer,
=======
        products: productsReduser
>>>>>>> 213913b33e4233044e0a0cc283799eda61534e9e
    }
})

export default store;