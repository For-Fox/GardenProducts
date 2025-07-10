import './Navi.scss'
import logo from '../../assets/logo.png'
import mode from '../../assets/mode.png'
import { CiHeart } from "react-icons/ci";
import { RiShoppingBagLine } from 'react-icons/ri';
import { NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import Modal from '../modal_window/Modal';

const Navi = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { products, likedProducts } = useSelector(state => state.products)
    const { cart } = useSelector(state => state.cart)

    const changeBugregMenu = () =>{
        setIsOpen(!isOpen)
    }

    const handleOpen = () => setIsOpen(true)
    const handleClose = () => setIsOpen(false)

    const oneDayDiscountedProduct = products
    .filter(prod => prod.discount === 50)
    .sort(() => 0.5 - Math.random())[0]

    return (
        <header>
            <div className={'header__c ' + (isOpen ? 'open' : '')}>
                <div className="header__left">
                    <img className='navi__container__logo' src={logo} alt="logo" />
                    <img className='navi__container__mode' src={mode} alt="mode" />
                </div>
                <div className="header_mid" onClick={handleOpen}>
                    <div className='header_mid_btn'>1 day discount!</div>
                    <nav>
                        <NavLink to="/"> Main Page</NavLink>
                        <NavLink to="/categories">Categories</NavLink>
                        <NavLink to="/products">All products</NavLink><NavLink to="/sales">All sales</NavLink>
                    </nav>
                </div>
                <div className="header_right">
                    <span className='header_right_shop-c'>
                        <NavLink to="/products/likedProducts">
                            <CiHeart />
                        </NavLink>
                        <span className='header_right-count'>{likedProducts.length}</span>
                    </span>

                    <span className='header_right_shop-c'>
                        <NavLink to="/cart">
                            <RiShoppingBagLine /></NavLink>
                        <span className='header_right-count'>{cart.length}</span>
                    </span>


                </div>
                <div className="header-burger-menu-c" onClick={changeBugregMenu}>
                    <div className="header-line"></div>
                    <div className="header-line"></div>
                    <div className="header-line"></div>
                    <div className="header-line"></div>
                </div>

            </div>
        </header>
    )
}

export default Navi
