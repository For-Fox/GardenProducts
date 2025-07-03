import { useEffect } from "react"
import { fetchProductsCategory } from "../../store/features/productsCategorySlice"
import { useDispatch, useSelector } from "react-redux"
import ProductCard from "../../components/products/ProductCard";
import './CategoryProduct.scss'
import { useParams } from "react-router";


const CategoryProduct = () => {
    const dispatch = useDispatch();
    const { categoryId } = useParams()

    

    const { products, loading, error } = useSelector((state) => state.productsCategory)

    useEffect(() => {
        dispatch(fetchProductsCategory(categoryId))
    }, [categoryId])
// ProductCard
    return (
        <div>
            {loading 
                ? <div>Loading...</div> 
                : <div className="products-c">
                    {products.map((elem) => {
                        return <ProductCard product={elem} key={elem.id} />
                    })}
                </div>}
        </div>
    )
}

export default CategoryProduct

