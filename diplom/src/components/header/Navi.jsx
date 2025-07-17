import './Navi.scss';
import logo from '../../assets/logo.png';
import { CiHeart } from "react-icons/ci";
import { RiShoppingBagLine } from 'react-icons/ri';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import Modal from '../modal_window/Modal';
import { addProductsToCart } from '../../store/features/cartSlice';
import { IoClose } from 'react-icons/io5';
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai';



const Navi = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { products, likedProducts } = useSelector(state => state.products)
    const { cart } = useSelector(state => state.cart)

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [randomProduct, setRandomProduct] = useState(null);
    const dispatch = useDispatch();

    const [isFavorite, setIsFavorite] = useState(false);
    const handleFavoriteClick = () => {
        setIsFavorite(!isFavorite);
    };


    const [isTheme, setIsTheme] = useState(false);
    const handlerTheme = () => {
        setIsTheme(!isTheme)
    };

    const toggleBurgerMenu = () => {
        setIsOpen(!isOpen);
    };

    //открытие модалки с рандомным товаром
    const handleOpenModal = () => {
        if (products.length === 0) return;

        const randomIndex = Math.floor(Math.random() * products.length);

        setRandomProduct(products[randomIndex]);
        setIsModalOpen(true);
    };

    //добавление товара в корзину
    const handleAddToCart = () => {
    if (!randomProduct) return;

    const productWithDiscount = {
        ...randomProduct,
        ...(randomProduct.discount && {
            discont_price: parseFloat((randomProduct.price * 0.5).toFixed(2)),
            price: parseFloat(randomProduct.price.toFixed(2))
        })
    };

    dispatch(addProductsToCart(productWithDiscount));
    setIsModalOpen(false);
};


    return (
        <div className="navi">
            <div className={`navi__container ${isOpen ? 'navi__container--open' : ''}`}>
                <div className="navi__left">
                    <img className="navi__container__logo" src={logo} alt="logo" />

                    <div className={'navi__container__mode ' + (isTheme ? 'dark' : 'white')} onClick={handlerTheme}>
                        <div className='navi__container__mode-boll'></div>
                        <svg className='navi__container__mode-sun' width="20.000000" height="20.000000" viewBox="0 0 20 20" fill="none">
                            <defs />
                            <path id="Vector" d="M9.99 16.76C9.64 16.76 9.35 17.04 9.35 17.4L9.35 19.35C9.35 19.71 9.64 20 9.99 20C10.35 20 10.64 19.71 10.64 19.35L10.64 17.4C10.64 17.04 10.35 16.76 9.99 16.76Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M9.99 3.23C10.35 3.23 10.64 2.94 10.64 2.59L10.64 0.64C10.64 0.28 10.35 0 9.99 0C9.64 0 9.35 0.28 9.35 0.64L9.35 2.59C9.35 2.94 9.64 3.23 9.99 3.23Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M4.3 14.78L2.92 16.15C2.67 16.4 2.67 16.81 2.92 17.07C3.05 17.19 3.21 17.25 3.38 17.25C3.55 17.25 3.71 17.19 3.84 17.07L5.21 15.69C5.47 15.44 5.47 15.03 5.21 14.78C4.96 14.52 4.55 14.52 4.3 14.78Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M15.23 5.4C15.4 5.4 15.56 5.34 15.69 5.21L17.07 3.84C17.32 3.58 17.32 3.18 17.07 2.92C16.81 2.67 16.41 2.67 16.15 2.92L14.77 4.3C14.52 4.55 14.52 4.96 14.77 5.21C14.9 5.34 15.07 5.4 15.23 5.4Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M3.23 9.99C3.23 9.64 2.95 9.35 2.59 9.35L0.64 9.35C0.28 9.35 0 9.64 0 9.99C0 10.35 0.28 10.64 0.64 10.64L2.59 10.64C2.95 10.64 3.23 10.35 3.23 9.99Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M19.35 9.35L17.4 9.35C17.04 9.35 16.76 9.64 16.76 9.99C16.76 10.35 17.04 10.64 17.4 10.64L19.35 10.64C19.71 10.64 20 10.35 20 9.99C20 9.64 19.71 9.35 19.35 9.35Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M4.3 5.21C4.43 5.34 4.59 5.4 4.76 5.4C4.92 5.4 5.09 5.34 5.21 5.21C5.47 4.96 5.47 4.55 5.21 4.3L3.84 2.92C3.58 2.67 3.18 2.67 2.92 2.92C2.67 3.18 2.67 3.58 2.92 3.84L4.3 5.21Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M15.69 14.78C15.44 14.52 15.03 14.52 14.78 14.78C14.52 15.03 14.52 15.44 14.78 15.69L16.15 17.07C16.28 17.19 16.44 17.25 16.61 17.25C16.77 17.25 16.94 17.19 17.07 17.07C17.32 16.81 17.32 16.4 17.07 16.15L15.69 14.78Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                            <path id="Vector" d="M9.99 4.18C6.79 4.18 4.18 6.79 4.18 9.99C4.18 13.2 6.79 15.8 9.99 15.8C13.2 15.8 15.8 13.2 15.8 9.99C15.8 6.79 13.2 4.18 9.99 4.18ZM9.99 14.51C7.5 14.51 5.48 12.49 5.48 9.99C5.48 7.5 7.5 5.47 9.99 5.47C12.49 5.47 14.51 7.5 14.51 9.99C14.51 12.49 12.49 14.51 9.99 14.51Z" fill="#8B8B8B" fill-opacity="1.000000" fill-rule="evenodd" />
                        </svg>

                        <svg className='navi__container__mode-moon' width="17.000000" height="16.997803" viewBox="0 0 17 16.9978" fill="none">
                            <defs />
                            <path id="Vector" d="M16.75 10.04C16.55 9.89 16.27 9.87 16.05 9.99C15 10.6 13.88 10.91 12.74 10.91C9.07 10.91 6.08 7.92 6.08 4.25C6.08 3.1 6.39 1.99 7 0.94C7.12 0.72 7.1 0.44 6.95 0.24C6.79 0.03 6.52 -0.05 6.28 0.02C4.5 0.53 2.91 1.62 1.78 3.08C0.61 4.59 0 6.4 0 8.32C0 13.1 3.89 16.99 8.67 16.99C10.58 16.99 12.4 16.38 13.91 15.21C15.37 14.08 16.46 12.49 16.97 10.71C17.04 10.47 16.96 10.2 16.75 10.04ZM8.67 15.74C4.58 15.74 1.25 12.41 1.25 8.32C1.25 5.56 2.83 3.05 5.23 1.79C4.96 2.58 4.82 3.41 4.82 4.25C4.82 8.61 8.38 12.16 12.74 12.16C13.58 12.16 14.4 12.03 15.2 11.76C13.94 14.16 11.43 15.74 8.67 15.74Z" fill="#FFFFFF" fill-opacity="1.000000" fill-rule="evenodd" />
                        </svg>

                    </div>
                </div>

                <div className="navi__center">
                    <div className="navi__promo" onClick={handleOpenModal}>1 day discount!</div>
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
                            <CiHeart />
                        </NavLink>
                        <span className="navi__right-icon-count">{likedProducts.length}</span>
                    </span>

                    <span className="navi__right-icon">
                        <NavLink to="/cart" className="navi__icon-link">
                            <RiShoppingBagLine />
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

                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                    {randomProduct && (
                        <div className="discount-modal">
                            <div className="discount-title-container">
                                <h2 className="discount-title">50% discount on product of the day!</h2>
                                <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
                                    <IoClose />
                                </button>
                            </div>


                            <div className='product-container'>
                                <div className="product-image-container">
                                    <img
                                        src={`${import.meta.env.APP_API_URL}${randomProduct.image}`}
                                        alt={randomProduct.title}
                                        className="product-image"
                                    />
                                    <div className="discount-badge">-50%</div>
                                    <div className="like-btn" onClick={handleFavoriteClick}>
                                        {isFavorite ? <AiFillHeart className='like-icon' /> : <AiOutlineHeart className='like-icon' />}
                                    </div>
                                </div>
                                <hr className='product-divider' />
                                <div className="product-info">
                                    <h3 className="product-name">{randomProduct.title}</h3>

                                    <div className="price-wrapper">
                                        <span className="current-price">
                                            ${(randomProduct.price * 0.5).toFixed(2)}
                                        </span>
                                        <span className="old-price">
                                            ${randomProduct.price.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="addToCart-container">
                                <button
                                    className="add-to-cart-btn"
                                    onClick={handleAddToCart}>
                                    Add to cart
                                </button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </div>
    );
};

export default Navi;

