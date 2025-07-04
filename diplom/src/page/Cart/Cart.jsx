import { useDispatch, useSelector } from "react-redux"
import { decrementCart, incrementCart, removeCart } from "../../store/features/cartSlice"
import { NavLink } from "react-router"
import '../../components/sections/Sections.scss'
import './Cart.scss'

const Cart = () => {
  const dispatch = useDispatch()
  const cartItem = useSelector(state => state.cart.cart)
  console.log(cartItem);


  const handleIncrementCart = (id) => {
    dispatch(incrementCart(id))
  }

  const handleDecrementCart = (id) => {
    dispatch(decrementCart(id))
  }

  const handleRemoveCart = (id) => {
    dispatch(removeCart(id))
  }


  return (
    <div className="container">
      <div className="section">

        <div className='section__title'>
          <h2>Shopping cart</h2>
          <div className='section__linie-wrapper'>
            <div className='section__linie'></div>
            <NavLink to="/"><div className='section__btn'>Back to the store</div></NavLink>
          </div>
        </div>

        <div className="cart__items">
          {cartItem.length === 0 ? (<p>В корзине нет товара</p>) : (
            cartItem.map(item => (
              <div className="cart__productCard" key={item.id}>
                <div className="cart__image">
                  <img src={`${import.meta.env.APP_API_URL}${item.image}`} alt={item.title} />
                </div>
                <div className="cart__info">
                  <div className="cart__info-title">{item.title}
                    <div className="cart__info-btnClose" onClick={() => handleRemoveCart(item.id)}>×</div>
                  </div>
                  <div className="cart__info-countPrice">
                    <div className="cart__info-count">
                      <div className="cart__info-count-decrement" onClick={() => handleDecrementCart(item.id)}>-</div>
                      <div className="cart__info-count-namber">{item.count}</div>
                      <div className="cart__info-count-increment" onClick={() => handleIncrementCart(item.id)}>+</div>
                    </div>
                    <div className='cart__info-price'>
                      {item.discont_price && (<span className='cart__info-price-discont'>${item.discont_price * item.count}</span>)}
                      <span className='cart__info-price-norm'>${item.price * item.count}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )
          }

          <div className="cart__order">
            <div className="cart__order_details">
              <span className="cart__order_details-info">Order detailes</span>
              <span className="cart__order_details-count">3 items</span>
              <span className="cart__order_details-count">Total</span>
              <span className="cart__order_details-price">$541.00</span>
            </div>
            <div className="cart__order-forma"></div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Cart