import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../store/features/productsSlice'
import ProductCard from '../components/products/ProductCard'
import '../components/sections/Sections.scss'
import { NavLink } from "react-router"

const AllProducts = () => {
  const dispatch = useDispatch()
  const { products, loading, error } = useSelector(state => state.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (loading || !products) return <p>Загрузка...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div className="container">
      <div className="section">
        <div className="section__linie-wrapper">
          <NavLink to="/">
            <div className="section__btn-mainPage">Main Page</div>
          </NavLink>
          <div className="section__linie"></div>
          <div className="section__btn-allSales">All Products</div>
        </div>

        <div className="section__title">
          <h2>All Products</h2>
        </div>

        <div className="section__list">
          {products.map(product => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllProducts
