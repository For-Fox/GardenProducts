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


    const onSortProducts = (type) => {

        const newDats = [...datas].sort((a, b) => {
            switch (type) {
                case 'low': return b.price - a.price;
                case 'hight': return a.price - b.price;
                case 'a-z':
                    const aText = a.title.toLowerCase()
                    const bText = b.title.toLowerCase()
                    if (aText > bText) return 1;
                    if (aText < bText) return -1;
                    return 0
            }
        })

        setDatas(newDats)
    }

    useEffect(() => {
        setDatas(products)
    }, [products]);


    const filterProducts = (filterInfo) => {
        if (filterInfo.from.trim() === '') filterInfo.from = 0
        if (filterInfo.to.trim() === '') filterInfo.to = Infinity;

        const newDatas = products.filter((elem) => {
            const isPrice = filterInfo.from <= elem.price && filterInfo.to >= elem.price;
            
            const isDiscount = filterInfo.isDiscount ? elem.discont_price : true

            return isPrice && isDiscount
        })
        setDatas(newDatas)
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


    useEffect(() => {
        dispatch(fetchProductsCategory(categoryId))
    }, [categoryId])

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

