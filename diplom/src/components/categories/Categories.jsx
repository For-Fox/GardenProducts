import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '../../store/features/categoriesSlice'

const Categories = () => {
    const dispatch = useDispatch()
    const { categories, loading, error } = useSelector(state => state.categories)

    useEffect(() => {
        dispatch(fetchCategories())
    }, [dispatch])

    if (loading || !categories) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка: {error.message}</p>;
    
    
  return (
    <div>
      <div className='categories__list'>
        {categories && categories.map((item, index) => (
          <div key={index}>{item?.title}</div>
        ))}
      </div>
      Categories
      </div>
  )
}

export default Categories