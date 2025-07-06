import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import ProductCard from "../components/products/ProductCard";
import '../components/sections/Sections.scss'
import NavigationHistory from "../components/sections/NavigationHistory";
import ProductsFilter from "../components/ProductsFilter/ProductsFilter";
import { fetchProducts } from "../store/features/productsSlice";


const CategoryProduct = () => {
    const dispatch = useDispatch();
    const { products, loading, error} = useSelector((state) => state.products);
    const [datas, setDatas] = useState(products)

    const onSortProducts = (type) => {

<<<<<<< HEAD
  // функция, которая оставляет только продукты со скидкой
  const getDiscountProducts = () => {
    return [...products]
      .filter((product) => product.discont_price !== null)
  }
=======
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
>>>>>>> 0ad849b87d79971407ecd7dfbfa03b6aac18d1b0

        setDatas(newDats)
    }

    useEffect(() => {
        setDatas(products.filter((elem) => elem.discont_price))
    }, [products]);


    const filterProducts = (filterInfo) => {
        if (filterInfo.from.trim() === '') filterInfo.from = 0
        if (filterInfo.to.trim() === '') filterInfo.to = Infinity;

        const newDatas = products.filter((elem) => {
            const isPrice = filterInfo.from <= elem.price && filterInfo.to >= elem.price;

            const isDiscount = elem.discont_price 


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
            text: "All sales",
            to: '/products'
        }
    ]



    useEffect(() => {
        dispatch(fetchProducts())
    }, [])

    return (
        <div className="container">
            <div className="section">
                <NavigationHistory histores={history} />
                <div className='section__title'>
                    <h2>Discounted items</h2>
                </div>
                <ProductsFilter isDiscount={false} filterProducts={filterProducts} onSortProducts={onSortProducts} />

                <div>
                    {loading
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

