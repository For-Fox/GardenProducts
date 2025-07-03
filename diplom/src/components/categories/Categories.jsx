import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '../../store/features/categoriesSlice'
import Category from './Category'
import './Categories.scss'
import '../sections/Sections.scss'
import { NavLink } from 'react-router'



const Categories = () => {
  const dispatch = useDispatch()
  const { categories, loading, error } = useSelector(state => state.categories)
  const [randomCatogories, setrandomCatogories] = useState([])

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    if (categories && categories.length > 0) {
      const random = [...categories]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4)
      setrandomCatogories(random)
    }
  }, [categories])


  if (loading || !categories) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error.message}</p>;


  return (
    <div className='container'>
      <div className='section'>
        <div className='section__title'>
          <h2>Categories</h2>
          <div className='section__linie-wrapper'>
            <div className='section__linie'></div>
            <NavLink to="/categories"><div className='section__btn'>All categories</div></NavLink>
          </div>
        </div>
        <div className='section__list'>
          {randomCatogories && randomCatogories.map((category) => (
            <div key={category.id}>
              <Category category={category} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Categories