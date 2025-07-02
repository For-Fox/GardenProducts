import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../store/features/productsSlice'
import ProductCard from '../../components/products/ProductCard'
import './AllProducts.scss'

const AllProducts = () => {
  const dispatch = useDispatch()
  const { products, loading, error } = useSelector(state => state.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (loading) return <p>Downloading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div className='all-products'>
      <h2 className='all-products__title'>All Products</h2>
      <div className='all-products__list'>
        {products && products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default AllProducts
