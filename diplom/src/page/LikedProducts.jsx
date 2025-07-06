import { useDispatch, useSelector } from 'react-redux'
import '../components/sections/Sections.scss'
import { NavLink } from 'react-router'
import ProductCard from '../components/products/ProductCard'
import { useEffect } from 'react'
import { fetchProducts } from '../store/features/productsSlice'

const LikedProducts = () => {
  const dispatch = useDispatch()
  const { likedProducts, products, loading } = useSelector(state => state.products)
  const likedItems = products.length ? products.filter(product => likedProducts.includes(product.id)) : [] 

  // повторяю dispatch(fetchProducts(), чтобы после перезагрузки страницы продукты загружались с сервера и потом отображались на этой странице используя LocalStorage (там сохраняются индексы необходимых продуктов)
    useEffect(() => {
      dispatch(fetchProducts())
    }, [dispatch])
  
  // фильтрация, чтобы загрузка likedProducts, проводилась только после того, как массив products загружен
  products.filter(product => likedProducts.includes(product.id))

    if (loading) { return <p>Loading...</p> }
    if (!likedItems.length) { return <p>No liked products</p> }

  return (
        <div className='container'>
      <div className='section'>
        <div className="section__linie-wrapper">
          <NavLink to="/"><div className='section__btn-notActive'>Main Page</div></NavLink>
          <div className="section__linie"></div>
          <div className='section__btn-active'>Liked products</div>
        </div>
        <div className='section__title'>
          <h2>Liked products</h2>
        </div>
        <div className='section__list'>
          {likedItems && likedItems.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LikedProducts