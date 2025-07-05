import { NavLink } from 'react-router';
import './Sections.scss';

const NavigationHistory = ({histores}) => {
  return (
      <div className="section__linie-wrapper">
        {histores.map((elem, i) => {
            if(i === histores.length - 1) {
            return <div key={i}
            className='section__btn-notActive __active'>{elem.text}</div> 
            }
            return <div key={i} className='section__btn_c'>
            <NavLink to={elem.to}  ><div className='section__btn-notActive'>{elem.text}</div></NavLink> 
            <div  className="section__linie-navigate"></div>
            </div>
        })}
          {/* <NavLink to="/"><div className='section__btn-notActive'>Main Page</div></NavLink>
          <div className="section__linie"></div>
          <div className='section__btn-active'>All sales</div> */}
        </div>
  )
}

export default NavigationHistory






