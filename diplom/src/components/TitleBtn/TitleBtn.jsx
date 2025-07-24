import { NavLink } from 'react-router'
import './TitleBtn.scss'
export const TitleBtn = ({ title, to, textBtn, bottom }) => {
    return (
        <div className='titleBtn'>
            <h2>{title}</h2>
            <div className='titleBtn__linie'>
                <div className='titleBtn__linie-el'></div>

            </div>
            <div className='titleBtn__btn'>

                <NavLink to={to}><div className='titleBtn__btn-elem' style={{ bottom }}>{textBtn}</div></NavLink>
            </div>
        </div>
    )
}
