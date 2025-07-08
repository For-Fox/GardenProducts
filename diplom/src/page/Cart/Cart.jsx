import { useDispatch, useSelector } from "react-redux"
import { decrementCart, incrementCart, removeCart } from "../../store/features/cartSlice"
import { NavLink } from "react-router"
import '../../components/sections/Sections.scss'
import './Cart.scss'
import { useEffect, useMemo, useState } from "react"
import ModalOrder from "../../components/modal/ModalOrder"

let cartForm = localStorage.getItem('cart-form');
if(cartForm) { // ==! null
  cartForm = JSON.parse(cartForm)
} else {
  cartForm = {
    name : '',
    tel : '',
    email : ''
  }
}


const Cart = () => {
  const dispatch = useDispatch()
  const cartItem = useSelector(state => state.cart.cart)

  const [isOpen, setIsOpen] = useState(false);

  const handleCloseModal = () => {
    setIsOpen(false)
  }

  const [name, setName] = useState({ text: cartForm.name, is: false })
  const [email, setEmail] = useState({ text: cartForm.email, is: false })
  const [tel, setTel] = useState({ text: cartForm.tel, is: false });

  useEffect(() => { 
    localStorage.setItem('cart-form', JSON.stringify({name : name.text, email : email.text, tel : tel.text}))
  }, [name, email, tel]) // save in LocalStorage

  const errorName = useMemo(() => {
    const { text, is } = name;
    // if(!is) return null
    let textError = '';
    if (text.trim() === '') textError = 'The field must not be empty';
    else if (text.length < 3) textError = 'Minimum three characters';
    else if (text.length > 50) textError = 'Maximum 50 characters';
    return { isError: !!textError, text: textError, is }
    // return { isError: boolean exist error or not, text: string ('' or 'some text') text error, is : boolean turn on or off validation (if false validation turn off) }
  }, [name])

  const errorTel = useMemo(() => {
    const { text, is } = tel;
    const numberRegex = /^\d+$/;
    let textError = '';
    if (text.trim() === '') textError = 'The field must not be empty';
    else if (text.length < 8) textError = 'Minimum 8 characters';
    else if (text.length > 15) textError = 'Maximum 15 characters';
    else if (!numberRegex.test(text)) {
  textError = 'Enter numbers only';
}
    return { isError: !!textError, text: textError, is }
  }, [tel])

  const errorEmail = useMemo(() => {
    const { text, is } = email;
    let textError = '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(text)) textError = 'Enter a valid email';
     return { isError: !!textError, text: textError, is }
  }, [email])

  const errorText = useMemo(() => {
    let errorT = []
    if (errorEmail.is && errorEmail.isError) errorT.push(errorEmail.text)
      // if validation turn on and error exist add error text to errorT (array)
    if (errorName.is && errorName.isError) errorT.push(errorName.text)
    if (errorTel.is && errorTel.is) errorT.push(errorTel.text)
    return errorT.join(' | ') 
  // change array to string 

  }, [errorEmail, errorName, errorTel])


  const handleInputName = (e) => {
    setName({ ...name, text: e.target.value })
  }
  const handleInputEmail = (e) => {
    setEmail({ ...email, text: e.target.value })
  }
  const handleInputTel = (e) => {
    setTel({ ...tel, text: e.target.value })
  }

  const handleSend = () => {
    setEmail({ ...email, is: true })
    setName({ ...name, is: true })
    setTel({ ...tel, is: true })

    if (errorEmail.isError || errorName.isError || errorTel.isError) return // error validation


      setIsOpen(true)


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
                            <rect id="ic x" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="white" fillOpacity="0" />
                          </clipPath>
                        </defs>
                        <rect id="ic x" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="#FFFFFF" fillOpacity="0" />
                        <g clipPath="url(#clip8_5172)">
                          <path id="Vector" d="M18 6L6 18" stroke="#424436" strokeOpacity="1.000000" strokeWidth="2.000000" strokeLinejoin="round" strokeLinecap="round" />
                          <path id="Vector" d="M6 6L18 18" stroke="#424436" strokeOpacity="1.000000" strokeWidth="2.000000" strokeLinejoin="round" strokeLinecap="round" />
                        </g>
                      </svg>
                      </div>
                    </div>
                    <div className="cart__info-countPrice">
                      <div className="cart__info-count">
                        <div className="cart__info-count-decrement" onClick={() => handleDecrementCart(item.id)}>
                          <svg width="16.000000" height="2.000000" viewBox="0 0 16 2" fill="none">
                            <defs />
                            <path id="Vector" d="M1 1L15 1" stroke="#8B8B8B" strokeOpacity="1.000000" strokeWidth="2.000000" strokeLinejoin="round" strokeLinecap="round" />
                          </svg>

                        </div>
                        <div className="cart__info-count-namber">{item.count}</div>
                        <div className="cart__info-count-increment" onClick={() => handleIncrementCart(item.id)}><svg width="24.000000" height="24.000000" viewBox="0 0 24 24" fill="none" >

                          <defs>
                            <clipPath id="clip17_1158">
                              <rect id="plus" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="white" fillOpacity="0" />
                            </clipPath>
                          </defs>
                          <rect id="plus" rx="0.000000" width="23.000000" height="23.000000" transform="translate(0.500000 0.500000)" fill="#FFFFFF" fillOpacity="0" />
                          <g clipPath="url(#clip17_1158)">
                            <path id="Vector" d="M5 12L19 12" stroke="#8B8B8B" strokeOpacity="1.000000" strokeWidth="2.000000" strokeLinejoin="round" strokeLinecap="round" />
                            <path id="Vector" d="M12 5L12 19" stroke="#8B8B8B" strokeOpacity="1.000000" strokeWidth="2.000000" strokeLinejoin="round" strokeLinecap="round" />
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
              <input onChange={handleInputName} value={name.text} type="name" className={"cart__order-forma-input " + (errorName.isError && errorName.is ? 'error' : '')} />
              <input onChange={handleInputTel} value={tel.text} type="tel" className={"cart__order-forma-input " + (errorTel.isError && errorTel.is ? 'error' : '')} />
              <input onChange={handleInputEmail} value={email.text} type="email" className={"cart__order-forma-input " + (errorEmail.isError && errorEmail.is ? 'error' : '')} />
              {errorText && <p>{errorText}</p>}
              <button className="cart__order-forma-button" onClick={handleSend}>Order</button>
            </div>
          </div>
        </div>
{/* 
         <NavLink to="/"><div className='section__btn_mobile'>Back to the store</div></NavLink> */}
      </div>


      <ModalOrder isOpen={isOpen} close={handleCloseModal} />
    </div>
  )
}

export default Cart