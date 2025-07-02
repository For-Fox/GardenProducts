import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../store/features/productsSlice"
import ProductCard from "../components/products/ProductCard"
import '../components/sections/Sections.scss'
import { NavLink } from "react-router"

const AllSales = () => {
  const dispatch = useDispatch()
  const { products, loading, error } = useSelector(state => state.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (loading || !products) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error.message}</p>;

  const getDiscountProducts = () => {
    return [...products]
      .filter((product) => product.discont_price !== null)
      .sort(() => Math.random() - 0.5)
  }

  const discountProducts = getDiscountProducts()

  return (
    <div className='container'>
      <div className='section'>
        <div className="section__linie-wrapper">
          <NavLink to="/"><div className='section__btn-mainPage'>Main Page</div></NavLink>
          <div className="section__linie"></div>
          <div className='section__btn-allSales'>All sales</div>
        </div>
        <div className='section__title'>
          <h2>Discounted items</h2>
        </div>
        <div className='section__list'>
          {discountProducts && discountProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllSales
