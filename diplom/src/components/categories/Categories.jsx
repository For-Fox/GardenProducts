import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '../../store/features/categoriesSlice'
import Category from './Category'
import '../styles/Sections.scss'
import { NavLink } from 'react-router'

const Categories = () => {
  const dispatch = useDispatch()
  const { categories, loading, error } = useSelector(state => state.categories)

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  // функция, которая выбирает 4 случайных категории
  const getRandomCategories = () => {
    return [...categories]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4)
  }

  const randomCategories = getRandomCategories()

  if (loading || !categories) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;


  return (
    <div className='container'>
      <div className='section'>
        <div className='section__title section__title-mobile'>
          <h2 className='section__title-mobile-h2'>Categories</h2>
          <div className='section__linie-wrapper section__linie-wrapper-mobile'>
            <div className='section__linie section__linie-mobile'></div>
            <NavLink to="/categories"><div className='section__btn section__btn-mobile'>All categories</div></NavLink>
          </div>
        </div> 
        <div className='section__list'>
          {randomCategories && randomCategories.map((category) => (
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