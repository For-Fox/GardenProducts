import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import '../components/styles/Sections.scss'
import { fetchProducts } from "../store/features/productsSlice";
import ProductCard from "../components/products/ProductCard";
import NavigationHistory from "../components/navigationHistory/NavigationHistory";
import ProductsFilter from "../components/ProductsFilter/ProductsFilter";
import Sceleton from "../components/sceleton/Sceleton";


const Allproducts = () => {
    const dispatch = useDispatch();
    const { products, loading } = useSelector((state) => state.products);
    // const { products, loading: realoading } = useSelector((state) => state.products);
    // const loading = true
    const [datas, setDatas] = useState(products)

    useEffect(() => {
        setDatas(products)
    }, [products]);

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    const onSortProducts = (type) => {

        const newDats = [...datas].sort((a, b) => {
            switch (type) {
                case 'low': return b.price - a.price;
                case 'hight': return a.price - b.price;
                case 'a-z': {
                    const aText = a.title.toLowerCase()
                    const bText = b.title.toLowerCase()
                    if (aText > bText) return 1;
                    if (aText < bText) return -1;
                    return 0
                }
            }
        })

        setDatas(newDats)
    }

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
            text: "All products",
            to: '/products'
        }
    ]


    return (
        <div className="container">
            <div className="section">
                <NavigationHistory histores={history} />
                <div className='section__title'>
                    <h2>All products</h2>
                </div>
                <ProductsFilter filterProducts={filterProducts} onSortProducts={onSortProducts} />

                <div className="section__list">
                    {loading
                        ? Array.from({ length: 12 }).map((_, i) => (
                            <Sceleton key={i} />
                        ))
                        : datas.map((elem) => {
                            return <ProductCard product={elem} key={elem.id} />
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default Allproducts