import './Header.scss'

const Header = () => {
  return (
    <div className='header'>
      <div className='header__container'>
        <h1 className='header__title'>Amazing Discounts <br />on Garden Products!</h1>
        <button className='header__checkOut'>Check out</button>
      </div>
    </div>
  )
}

export default Header