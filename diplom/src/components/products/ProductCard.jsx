import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';
import './Products.scss'
import { RiShoppingBagFill, RiShoppingBagLine } from 'react-icons/ri';

const ProductCard = ({ product }) => {

  const percentage = ((product.price - product.discont_price) / product.price) * 100;

  return (
    <div className="productCard">
      <div className="productCard__image">
        <img
          src={`${import.meta.env.APP_API_URL}${product.image}`}
          alt={product.title}
          className="product-image"
        />
        {product.discont_price && <div className='productCard__percentage'>-{Math.round(percentage)}%</div>}
        <div className='productCard__icons'>
          <div className='productCard__icons-item'>
            <span className='productCard__icons-heart-fill'><AiFillHeart /></span>
            <span className='productCard__icons-heart-stroke'><AiOutlineHeart /></span>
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