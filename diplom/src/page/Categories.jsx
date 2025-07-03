import { useDispatch, useSelector } from "react-redux"
import { fetchCategories } from "../store/features/categoriesSlice"
import { useEffect } from "react"
import Category from "../components/categories/Category"
import { NavLink } from "react-router"

const Categories = () => {

  const dispatch = useDispatch()
  const { categories, loading, error } = useSelector(state => state.categories)

    useEffect(() => {
      dispatch(fetchCategories())
    }, [dispatch])

  if (loading || !categories) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error.message}</p>;

  return (
    <div className="container">
      <div className="section">
        <div className="section__linie-wrapper">
        <NavLink to="/"><div className='section__btn-notActive'>Main Page</div></NavLink>
        <div className="section__linie"></div>
        <div className='section__btn-active'>Categories</div>
      </div>
      <div className='section__title'>
        <h2>Categories</h2>
      </div>
      <div className='section__list-five'>
        {categories && categories.map((category) => (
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
