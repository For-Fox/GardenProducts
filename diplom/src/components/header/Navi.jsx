import './Navi.scss'
import logo from '../../assets/logo.png'
import mode from '../../assets/mode.png'
import { CiHeart } from "react-icons/ci";
import { RiShoppingBagLine } from 'react-icons/ri';
import { NavLink } from 'react-router';
import { useSelector } from 'react-redux';

const Navi = () => {
    const { likedProducts } = useSelector(state => state.products)

    return (
        <div className='container'>
            <div className="navi">
                <div className='navi__container'>
                    <div className='navi__container_logo'>
                        <img className='navi__container__logo' src={logo} alt="logo" />
                        <img className='navi__container__mode' src={mode} alt="mode" />
                    </div>
                    <div className='navi__container_center'>
                        <div className='navi__container_center_discount'><span>1 day discount</span></div>
                        <div className='navi__container_center_categories'>
                            <ul>
                                <li><NavLink to="/"> Main Page</NavLink></li>
                                <li><NavLink to="/categories">Categories</NavLink></li>
                                <li><NavLink to="/products">All products</NavLink></li>
                                <li><NavLink to="/sales">All sales</NavLink></li>
                            </ul>
                        </div>
                    </div>
                    <div className='navi__container_icon'>
                        <NavLink to="/products/likedProducts"><span className='navi__container_icon__heart'><CiHeart /></span></NavLink>
                        <span className='navi__container_icon__shoppingBag'><RiShoppingBagLine /></span>
                        <span className='navi__container_icon__count'>{likedProducts.length}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navi