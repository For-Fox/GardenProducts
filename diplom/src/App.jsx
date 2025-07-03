import { Route, Routes } from 'react-router'
import './App.scss'
import Layout from './components/layout/Layout'
import Home from './page/Home'
import Categories from './page/Categories'
import AllProducts from './page/AllProducts'
import AllSales from './page/AllSales'
import NotFound from './page/NotFound/NotFound'
<<<<<<< HEAD
import NotFound from './page/NotFound'
import CategoryProduct from './page/CategoryProduct/CategoryProduct'


=======
import CategoryProduct from './page/CategoryProduct/CategoryProduct'

>>>>>>> e7b2c3e6212c94eca6c5be03e1e4aff1aeb7a078
function App() {


  return (
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='categories' element={<Categories />}/>
          <Route path='categoriesProduct/:categoryId' element={<CategoryProduct/>}/>
          <Route path='products' element={<AllProducts />}/>
          <Route path='sales' element={<AllSales />}/>
          <Route path='*' element={<NotFound />}/>
        </Route>
      </Routes>
  )
}

export default App
