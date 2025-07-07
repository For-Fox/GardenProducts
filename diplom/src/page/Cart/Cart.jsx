import { useDispatch, useSelector } from "react-redux"
import { decrementCart, incrementCart, removeCart } from "../../store/features/cartSlice"
import { NavLink } from "react-router"
import '../../components/sections/Sections.scss'
import './Cart.scss'
import { useEffect, useMemo, useState } from "react"

const Cart = () => {
  const dispatch = useDispatch()
  const cartItem = useSelector(state => state.cart.cart)

  const [name, setName] = useState({text : '', is : false})
  const [email, setEmail] = useState({text : '', is : false})
  const [tel, setTel] = useState({text : '', is : false});

  useEffect(()=>{},[name, email, tel]) // save in LocalStorage

  const errorName = useMemo(() => {
      const {text, is} = name;
      if(!is) return ''
      if(text.trim() === '') return 'Pole no zero';
      if(text.length < 3) return 'min 3 symbol';
      if(text.length > 50) return 'max 50 symbol';
      return ''
  },[name])

  const errorTel = useMemo(() => {
      const {text, is} = tel;
      if(!is) return ''
      if(text.trim() === '') return 'Pole no zero';
      if(text.length < 8) return 'min 8 symbol';
      if(text.length > 15) return 'max 15 symbol';
      return ''
  },[tel])

  const errorEmail = useMemo(() => {
      const {text, is} = email;
      if(!is) return ''
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(text)) return 'Введите корректный email';
      return ''
  },[email])

  const errorText = useMemo(() => {
    let errorT = []
    if(errorEmail) errorT.push(errorEmail)
    if(errorName) errorT.push(errorName)
    if(errorTel) errorT.push(errorTel)
    return errorT.join(' | ')
  },[errorEmail, errorName, errorTel])


  const handleInputName = (e) => {
    setName({...name, text : e.target.value})
  }
  const handleInputEmail = (e) => {
    setEmail({...email, text : e.target.value})
  }
  const handleInputTel = (e) => {
    setTel({...tel, text : e.target.value})
  }

  const handleSend = () => {
    setEmail({...email, is : true})
    setName({...name, is : true})
    setTel({...tel, is : true})


  }



  // функция прибавления количества продукта в корзине
  const handleIncrementCart = (id) => {
    dispatch(incrementCart(id))
  }

  // функция отнимания количества продукта в корзине
  const handleDecrementCart = (id) => {
    dispatch(decrementCart(id))
  }

  // функция удаления товара из корзины
  const handleRemoveCart = (id) => {
    dispatch(removeCart(id))
  }

  // функция подсчета total
  const total = cartItem.reduce((acc, item) => {
    const price = item.discont_price || item.price
    return acc + price * item.count
  }, 0)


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

        <div className="cart">
          <div className="cart__items">
            {cartItem.length === 0 ? (<p>There are no products in the cart</p>) : (
              cartItem.map(item => (
                <div className="cart__productCard" key={item.id}>
                  <div className="cart__image">
                    <img src={`${import.meta.env.APP_API_URL}${item.image}`} alt={item.title} />
                  </div>
                  <div className="cart__info">
                    <div className="cart__info-title">{item.title}
                      <div className="cart__info-btnClose" onClick={() => handleRemoveCart(item.id)}><svg width="24.000000" height="24.000000" viewBox="0 0 24 24" fill="none">

                        <defs>
                          <clipPath id="clip8_5172">
                            <rect id="ic x" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="white" fill-opacity="0" />
                          </clipPath>
                        </defs>
                        <rect id="ic x" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="#FFFFFF" fill-opacity="0" />
                        <g clip-path="url(#clip8_5172)">
                          <path id="Vector" d="M18 6L6 18" stroke="#424436" stroke-opacity="1.000000" strokeWidth="2.000000" stroke-linejoin="round" stroke-linecap="round" />
                          <path id="Vector" d="M6 6L18 18" stroke="#424436" stroke-opacity="1.000000" strokeWidth="2.000000" stroke-linejoin="round" stroke-linecap="round" />
                        </g>
                      </svg>
                      </div>
                    </div>
                    <div className="cart__info-countPrice">
                      <div className="cart__info-count">
                        <div className="cart__info-count-decrement" onClick={() => handleDecrementCart(item.id)}>
                          <svg width="16.000000" height="2.000000" viewBox="0 0 16 2" fill="none">
                            <defs />
                            <path id="Vector" d="M1 1L15 1" stroke="#8B8B8B" stroke-opacity="1.000000" stroke-width="2.000000" stroke-linejoin="round" stroke-linecap="round" />
                          </svg>

                        </div>
                        <div className="cart__info-count-namber">{item.count}</div>
                        <div className="cart__info-count-increment" onClick={() => handleIncrementCart(item.id)}><svg width="24.000000" height="24.000000" viewBox="0 0 24 24" fill="none" >

                          <defs>
                            <clipPath id="clip17_1158">
                              <rect id="plus" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="white" fill-opacity="0" />
                            </clipPath>
                          </defs>
                          <rect id="plus" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="#FFFFFF" fill-opacity="0" />
                          <g clip-path="url(#clip17_1158)">
                            <path id="Vector" d="M5 12L19 12" stroke="#8B8B8B" stroke-opacity="1.000000" stroke-width="2.000000" stroke-linejoin="round" stroke-linecap="round" />
                            <path id="Vector" d="M12 5L12 19" stroke="#8B8B8B" stroke-opacity="1.000000" stroke-width="2.000000" stroke-linejoin="round" stroke-linecap="round" />
                          </g>
                        </svg>
                        </div>
                      </div>
                      <div className='cart__info-price'>
                        {item.discont_price !== null ? (
                          <>
                            <span className='cart__info-price-discont'>${item.discont_price * item.count}</span>
                            <span className='cart__info-price-norm'>${item.price * item.count}</span>
                          </>
                        ) : (
                          <span className='cart__info-price-discont'>${item.price * item.count}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )
            }
          </div>

          <div className="cart__order">
            <div className="cart__order_details">
              <h2 className="cart__order_details-info">Order detailes</h2>

              <div className="cart__order_details-count">{cartItem.length} item{cartItem.length === 1 ? '' : 's'}</div>

              <div className="cart__order_details-price">
                <span className="cart__order_details-price-total">Total</span>
                <span className="cart__order_details-price-value">${total.toFixed(2)}</span>
              </div>

            </div>

            <div className="cart__order-forma">
              <input onChange={handleInputName} value={name.text} type="name" className={"cart__order-forma-input " + (errorName ? 'error' : '')} />
              <input onChange={handleInputTel} value={tel.text} type="tel" className={"cart__order-forma-input " + (errorTel ? 'error' : '')} />
              <input onChange={handleInputEmail} value={email.text} type="email" className={"cart__order-forma-input " + (errorEmail ? 'error' : '')} />
              {errorText && <p>{errorText}</p>}
              <button className="cart__order-forma-button" onClick={handleSend}>Order</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart