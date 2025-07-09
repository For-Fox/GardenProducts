import { Route, Routes } from 'react-router'
import './App.scss'
import Layout from './components/layout/Layout'
import Home from './page/Home'
import Categories from './page/Categories'
import AllProducts from './page/AllProducts'
import AllSales from './page/AllSales'
import NotFound from './page/NotFound/NotFound'
import CategoryProduct from './page/CategoryProduct/CategoryProduct'
import LikedProducts from './page/LikedProducts'
import Cart from './page/Cart/Cart'
import ProductPage from './page/productPage/ProductPage'
import './components/styles/productCount.scss'

function App() {

  return (
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='categories' element={<Categories />}/>
          <Route path='categoriesProduct/:categoryId' element={<CategoryProduct/>}/>
          <Route path='products' element={<AllProducts />}/>
          <Route path='products/likedProducts' element={<LikedProducts />}/>
          <Route path='sales' element={<AllSales />}/>
          <Route path='cart' element={<Cart />}/>
          <Route path='*' element={<NotFound />}/>
          <Route path="/product/:id" element={<ProductPage />} />
        </Route>
      </Routes>
  )
}

export default App
