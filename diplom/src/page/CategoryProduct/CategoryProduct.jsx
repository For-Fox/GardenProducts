import { useEffect } from "react"
import { fetchProductsCategory } from "../../store/features/productsCategorySlice"
import { useDispatch, useSelector } from "react-redux"
import ProductCard from "../../components/products/ProductCard";
import './CategoryProduct.scss'
import { useParams } from "react-router";


const CategoryProduct = () => {
    const dispatch = useDispatch();
    const { categoryId } = useParams()
    console.log(categoryId)


    const { products, loading, error } = useSelector((state) => state.productsCategory)
    console.log(products)
    useEffect(() => {
        dispatch(fetchProductsCategory(categoryId))
    }, [categoryId])
    
    return (
        <div>
            <div className="points">
                <div className="main_page">
                    <p>Main page</p>
                </div>
                <div className="categories">
                    <p>Categories</p>
                </div>
                <div className="current_page">
                    {products.category.title}
                </div>
            </div>
            <div className="title_page">
                <h1>{products.category.title}</h1>
            </div>
            <div className="filter_tools"></div>
            {loading
                ? <div>Loading...</div>
                : <div className="products-c">
                    {products.data?.map((elem) => {
                        return <ProductCard product={elem} key={elem.id} />
                    })}
                </div>}
        </div>
    )
}

export default CategoryProduct

