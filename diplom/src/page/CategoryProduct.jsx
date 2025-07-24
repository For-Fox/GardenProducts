import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router";
import { fetchProductsCategory } from "../store/features/productsCategorySlice"
import ProductCard from "../components/products/ProductCard";
import '../components/styles/Sections.scss'
import NavigationHistory from "../components/navigationHistory/NavigationHistory";
import ProductsFilter from "../components/ProductsFilter/ProductsFilter";


const CategoryProduct = () => {
    const dispatch = useDispatch();
    const { categoryId } = useParams()
    const { products, loading, error, category } = useSelector((state) => state.productsCategory);
    const [datas, setDatas] = useState(products)
    
    
    useEffect(() => {
        dispatch(fetchProductsCategory(categoryId))
    }, [categoryId]) // Загружает данные выбранной категории каждый раз при изменении categoryId
    
    
    useEffect(() => { // отработывает тогда когда обновиться products(появиться новый массив)
        setDatas(products)
    }, [products]);
    
    const onSortProducts = (type) => { // сортирует список товаров datas по заданному критерию type: по цене(от выс. к низ.), по цене(от низ. к выс.) и по алфавиту(по названию товара)

        const newData = [...datas].sort((a, b) => {
            switch (type) {
                case 'low': return b.price - a.price;
                case 'hight': return a.price - b.price;
                case 'a-z': {
                    const aText = a.title.toLowerCase()
                    const bText = b.title.toLowerCase()
                    if (aText > bText) return 1; // а идет после b
                    if (aText < bText) return -1; // а идет перед b
                    return 0
                }
            }
        })

        setDatas(newData)
    }



    const filterProducts = (filterInfo) => { //фильтрует список товаров(products) по условиям, которые задал пользователь: фильтр по цене from-to и фильтр по скидке
        // Оброботка пустых значений:
        if (filterInfo.from.trim() === '') filterInfo.from = 0
        if (filterInfo.to.trim() === '') filterInfo.to = Infinity;

        const newDatas = products.filter((elem) => { // Фильтрация массива
            const isPrice = filterInfo.from <= elem.price && filterInfo.to >= elem.price; //проверка цены
            
            const isDiscount = filterInfo.isDiscount ? elem.discont_price : true //проверка скидки

            return isPrice && isDiscount // Итоговое условие
        })
        setDatas(newDatas) // сохранение отфильтрованного массива в состаяние datas
    }


    const history = [
        {
            text: "Main page",
            to: '/' 
        },
        {
            text: "Categories",
            to: '/categories'
        },
        {
            text: category.title,
            to: '/'
        }
    ]



    return (
        <div className="container">
            <div className="section">
                <NavigationHistory histores={history} />
                <div className='section__title'>
                    <h2>{category.title}</h2>
                </div>
                <ProductsFilter filterProducts={filterProducts} onSortProducts={onSortProducts} />

                <div>
                    {error
                        ? <h2 className="error-title">Something Error</h2>
                        : loading
                            ? <div>Loading...</div>
                            : <div className="section__list">
                                {datas.map((elem) => {
                                    return <ProductCard product={elem} key={elem.id} />
                                })}
                            </div>}
                </div>
            </div>
        </div>
    )
}

export default CategoryProduct

