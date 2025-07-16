import { useDispatch, useSelector } from 'react-redux'
import '../components/styles/Sections.scss'
import { NavLink } from 'react-router'
import ProductCard from '../components/products/ProductCard'
import { useEffect } from 'react'
import { fetchProducts } from '../store/features/productsSlice'
import Sceleton from '../components/sceleton/Sceleton'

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
        <div className="section__list">
          {!likedItems.length ? <p className='section__no-liked-products'>No liked products</p> :
            loading
              ? Array.from({ length: 8 }).map((_, i) => (
                <Sceleton key={i} />
              ))
              : likedItems && likedItems.map((product) => {
                return <ProductCard product={product} key={product.id} />
              })
          }
        </div>
      </div>
    </div>
  )
}

export default LikedProducts