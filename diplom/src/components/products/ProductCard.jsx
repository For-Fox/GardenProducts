import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';
import './Products.scss'
import { RiShoppingBagFill, RiShoppingBagLine } from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux';
import { getLikedProducts } from '../../store/features/productsSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const { likedProducts } = useSelector(state => state.products)
  const isLiked = likedProducts.includes(product.id)

   const handleLikedProducts = () => {
      dispatch(getLikedProducts(product.id))
    }

  const getpercentage = (product) => {
        if (product.discont_price === null) {
        return 0; 
    }
    const percentage = ((product.price - product.discont_price) / product.price) * 100;
    return -percentage;
  }

  return (
    <div className="productCard">
      <div className="productCard__image">
        <img
          src={`${import.meta.env.APP_API_URL}${product.image}`}
          alt={product.title}
          className="product-image"
        />
        <div className='productCard__percentage'>{Math.round(getpercentage(product))}%</div>
        <div className='productCard__icons'>
          <div className='productCard__icons-item'>
            <span 
              className={`productCard__icons-heart-fill ${isLiked ? 'liked' : ''}`}
              onClick={handleLikedProducts}><AiFillHeart />
            </span>
            <span className={`productCard__icons-heart-stroke ${isLiked ? 'hidden' : ''}`}><AiOutlineHeart /></span>
          </div>
          <div className='productCard__icons-item'>
            <span className='productCard__icons-hoppingBag-fill'><RiShoppingBagFill /></span>
            <span className='productCard__icons-hoppingBag-stroke'><RiShoppingBagLine /></span>
          </div>
        </div>
      </div>
      <div className='productCard__info'>
        <div className="productCard__title">{product.title}</div>
        <div className='productCard__price'>
          <span className='productCard__price-norm'>${product.discont_price || product.price}</span>
         {product.discont_price && <span className='productCard__price-discount'> ${product.price}</span>}
        </div>
      </div>
    </div>
  )
}

export default ProductCard