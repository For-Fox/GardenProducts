import { useDispatch, useSelector } from 'react-redux'
import '../components/styles/Sections.scss'
import ProductCard from '../components/products/ProductCard'
import { useEffect, useState } from 'react'
import { fetchProducts } from '../store/features/productsSlice'
import Sceleton from '../components/sceleton/Sceleton'
import ProductsFilter from '../components/ProductsFilter/ProductsFilter'
import NavigationHistory from '../components/navigationHistory/NavigationHistory'

const LikedProducts = () => {
  const dispatch = useDispatch()
  const { likedProducts, products, loading } = useSelector(state => state.products)
  const [originDatas, setOriginDatas] = useState(products.filter(product => likedProducts.includes(product.id)))

  const [datas, setDatas] = useState(originDatas)

  const onSortProducts = (type) => {

    const newDatas = [...datas].sort((a, b) => {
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

    setDatas(newDatas)
  }

  useEffect(() => {
    setOriginDatas(products.filter(product => likedProducts.includes(product.id)))
  }, [products]);


  const filterProducts = (filterInfo) => {
    if (filterInfo.from.trim() === '') filterInfo.from = 0
    if (filterInfo.to.trim() === '') filterInfo.to = Infinity;

    const newDatas = originDatas.filter((elem) => {
      const isPrice = filterInfo.from <= elem.price && filterInfo.to >= elem.price;
      return isPrice
    })
    setDatas(newDatas)
  }

  // повторяю dispatch(fetchProducts(), чтобы после перезагрузки страницы продукты загружались с сервера и потом отображались на этой странице используя LocalStorage (там сохраняются индексы необходимых продуктов)
  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  // фильтрация, чтобы загрузка likedProducts, проводилась только после того, как массив products загружен
  // products.filter(product => likedProducts.includes(product.id))


  const history = [
    {
      text: "Main page",
      to: '/'
    },
    {
      text: "Liked products",
      to: '/'
    }
  ]


  return (
    <div className='container'>
      <div className='section'>
        <NavigationHistory histores={history} />
        <div className='section__title'>
          <h2>Liked products</h2>
        </div>
        <ProductsFilter filterProducts={filterProducts} onSortProducts={onSortProducts} isDiscount={false} />
        <div className="section__list">
          {!datas.length ? <p className='section__no-liked-products'>No liked products</p> :
            loading
              ? Array.from({ length: 8 }).map((_, i) => (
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

export default LikedProducts