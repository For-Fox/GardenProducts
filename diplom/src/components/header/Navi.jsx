import './Navi.scss';
import logo from '../../assets/logo.png';
import { NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { AiOutlineMoon } from 'react-icons/ai';
import { PiSun } from 'react-icons/pi';
import { HiMiniHeart } from "react-icons/hi2";
import { HiOutlineShoppingBag } from "react-icons/hi";

const Navi = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { likedProducts } = useSelector(state => state.products);
    const { cart } = useSelector(state => state.cart);

    const [isTheme, setIsTheme] = useState(false);
    const handlerTheme = () => {
        setIsTheme(!isTheme)
    }

    const toggleBurgerMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="navi">
            <div className={`navi__container ${isOpen ? 'navi__container--open' : ''}`}>
                <div className="navi__left">
                    <img className="navi__container__logo" src={logo} alt="logo" />

                    <div className={'navi__container__mode ' + (isTheme ? 'dark' : 'white')} onClick={handlerTheme}>
                        <div className='navi__container__mode-boll'></div>

                        <PiSun className='navi__container__mode-sun'/>

                        <AiOutlineMoon className='navi__container__mode-moon' />

                    </div>
                </div>

                <div className="navi__center">
                    <div className="navi__promo">1 day discount!</div>
                    <nav className="navi__menu">
                        <ul className="navi__menu-list">
                            <li className="navi__menu-item">
                                <NavLink to="/" >Main Page</NavLink>
                            </li>
                            <li className="navi__menu-item">
                                <NavLink to="/categories" >Categories</NavLink>
                            </li>
                            <li className="navi__menu-item">
                                <NavLink to="/products" >All products</NavLink>
                            </li>
                            <li className="navi__menu-item">
                                <NavLink to="/sales" >All sales</NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className="navi__right">
                    <span className="navi__right-icon">
                        <NavLink to="/products/likedProducts">
                            <HiMiniHeart />
                        </NavLink>
                        <span className="navi__right-icon-count">{likedProducts.length}</span>
                    </span>

                    <span className="navi__right-icon">
                        <NavLink to="/cart" className="navi__icon-link">
                            <HiOutlineShoppingBag />
                        </NavLink>
                        <span className="navi__right-icon-count">{cart.length}</span>
                    </span>
                </div>

                <div className="navi__burger" onClick={toggleBurgerMenu}>
                    <div className="navi__burger-line"></div>
                    <div className="navi__burger-line"></div>
                    <div className="navi__burger-line"></div>
                    <div className="navi__burger-line"></div>
                </div>
            </div>
        </div>
    );
};

export default Navi;

