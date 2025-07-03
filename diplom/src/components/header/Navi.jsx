import './Navi.scss'
import logo from '../../assets/logo.png'
import mode from '../../assets/mode.png'
import { CiHeart } from "react-icons/ci";
import { LuShoppingBag } from 'react-icons/lu';
import { RiShoppingBagLine } from 'react-icons/ri';
import { NavLink } from 'react-router';

const Navi = () => {
    return (
        <div className='container'>
            <div className="navi">
                <div className='navi_container'>
                    <div className='navi_logo'>
                        <img className='navi_logo__logo' src={logo} alt="logo" />
                        <img className='navi_logo__mode' src={mode} alt="mode" />
                    </div>
                    <div className='navi_center'>
                        <div className='discount'><span>1 day discount</span></div>
                        <div className='categories'>
                            <ul>
                                <li><NavLink to="/"> Main Page</NavLink></li>
                                <li><NavLink to="/categories">Categories</NavLink></li>
                                <li><NavLink to="/products">All products</NavLink></li>
                                <li><NavLink to="/sales">All sales</NavLink></li>
                            </ul>
                        </div>
                    </div>
                    <div className='icon'>
                        <span className='icon__heart'><CiHeart /></span>
                        <span className='icon__shoppingBag'><RiShoppingBagLine /></span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navi