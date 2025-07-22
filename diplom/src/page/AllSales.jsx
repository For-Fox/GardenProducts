import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import ProductCard from "../components/products/ProductCard";
import '../components/styles/Sections.scss'
import NavigationHistory from "../components/navigationHistory/NavigationHistory";
import ProductsFilter from "../components/ProductsFilter/ProductsFilter";
import { fetchProducts } from "../store/features/productsSlice";
import Sceleton from "../components/sceleton/Sceleton";


const AllSales = () => {
    const dispatch = useDispatch();
    const { products, loading } = useSelector((state) => state.products);
    const [datas, setDatas] = useState(products)

    const onSortProducts = (type) => {

        const newDatas = [...datas].sort((a, b) => {
            switch (type) {
                case 'low': return b.price - a.price;
                case 'hight': return a.price - b.price;
                case 'a-z':{
                    const aText = a.title.toLowerCase()
                    const bText = b.title.toLowerCase()
                    if (aText > bText) return 1;
                    if (aText < bText) return -1;
                    return 0
                }
            }
        })
        setDatas(newDatas)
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
        { text: "Main page", to: '/' },
        { text: "All sales", to: '/products' }
    ]

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    return (
        <div className="container">
            <div className="section">
                <NavigationHistory histores={history} />
                <div className='section__title'>
                    <h2>Discounted items</h2>
                </div>
                <ProductsFilter isDiscount={false} filterProducts={filterProducts} onSortProducts={onSortProducts} />
                <div className="section__list">
                    {loading
                        ? Array.from({ length: 12 }).map((_, i) => (
                            <Sceleton key={i} />
                        ))
                        : datas && datas.map((product) => {
                            return <ProductCard product={product} key={product.id} />
                        })
                    }
                </div>

            </div>
        </div>
    )
}

export default AllSales