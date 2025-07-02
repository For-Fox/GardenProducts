import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../products/ProductCard'
import './Products.scss'
import '../sections/Sections.scss'
import { fetchProducts } from '../../store/features/productsSlice'

const Products = () => {
  const dispatch = useDispatch()
  const { products, loading, error } = useSelector(state => state.products)
  // const [discountProducts, setdiscountProducts] = useState([])

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  // useEffect(() => {
  //   if (products && products.length > 0) {
  //     const discountProducts = [...products]
  //       .filter((product) => product.discont_price !== null)
  //       .sort(() => Math.random() - 0.5)
  //       .slice(0, 4)
  //     setdiscountProducts(discountProducts)
  //   }
  // }, [products])

  if (loading || !products) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error.message}</p>;

  const discountProducts = [...products]
    .filter((product) => product.discont_price !== null)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4)
    
  return (
    <div className='container'>
      <div className='section'>
        <div className='section__title'>
          <h2>Sale</h2>
          <div className='section__linie-wrapper'>
            <div className='section__linie'></div>
            <div className='section__btn'>All sales</div>
          </div>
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

export default Products