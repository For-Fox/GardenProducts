import { NavLink } from 'react-router';
import './NavigationHistory.scss';


const NavigationHistory = ({histores}) => { // Принимает массив где последовательно каждый элемент отвечет за путь к этой странице. этот массив отображается ниже и все элементы массива кликабельны кроме последнего 
  return (
      <div className="navigationHistory">
        {histores.map((elem, i) => {
            if(i === histores.length - 1) {
            return <div key={i} className='navigationHistory__btn'><div key={i}
            className='navigationHistory__btn-notActive __active'>{elem.text}</div> </div>
            }
            return <div key={i} className='navigationHistory__btn'>
            <NavLink to={elem.to} ><div className='navigationHistory__btn-notActive'>{elem.text}</div></NavLink> 
            <div  className="navigationHistory__btn__linie"></div>
            </div>
        })}
        </div>
      // <div className="section__linie-wrapper">
      //   {histores.map((elem, i) => {
      //       if(i === histores.length - 1) {
      //       return <div key={i}
      //       className='section__btn-notActive __active'>{elem.text}</div> 
      //       }
      //       return <div key={i} className='section__btn_container'>
      //       <NavLink to={elem.to} ><div className='section__btn-notActive'>{elem.text}</div></NavLink> 
      //       <div  className="section__linie-navigate"></div>
      //       </div>
      //   })}
      //   </div>
  )
}

export default NavigationHistory






