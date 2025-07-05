import { useSelector } from 'react-redux'
import '../components/sections/Sections.scss'
import { NavLink } from 'react-router'
import ProductCard from '../components/products/ProductCard'

const LikedProducts = () => {
  const { likedProducts, products } = useSelector(state => state.products)
  const likedItems = products.filter(product => likedProducts.includes(product.id))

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