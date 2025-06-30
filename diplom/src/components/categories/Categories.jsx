import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '../../store/features/categoriesSlice'
import Category from './Category'
import './Categories.scss'

const Categories = () => {
  const dispatch = useDispatch()
  const { categories, loading, error } = useSelector(state => state.categories)
  // const [randomCatogories, setrandomCatogories] = useState([])

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  // useEffect(() => {
  //   if (categories && categories.length > 0) {
  //     const random = [...categories]
  //       .sort(() => Math.random() - 0.5)
  //       .slice(0, 4)
  //     setrandomCatogories(random)
  //   }
  // }, [categories])

  const randomCatogories = categories.
  slice (0, 4)

  if (loading || !categories) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error.message}</p>;


  return (
    <div className='categories'>
      <div className='categories__container'>
        <div className='categories__title'>
          <h2>Categories</h2>
          <div className='categories__linie-wrapper'>
            <div className='categories__linie'></div>
            <div className='categories__btn'>All categories</div>
          </div>
        </div>
        <div className='categories__list'>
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