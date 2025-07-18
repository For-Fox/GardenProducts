import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import NavigationHistory from "../../components/navigationHistory/NavigationHistory";
import "./ProductPage.scss";
import { fetchCategories } from "../../store/features/categoriesSlice";
import { addProductsToCart } from "../../store/features/cartSlice";
import { getLikedProducts } from "../../store/features/productsSlice";
import { HiMiniHeart, HiOutlineHeart } from "react-icons/hi2";

const ProductPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const products = useSelector((state) => state.products.products);
  const { categories } = useSelector((state) => state.categories)
  const cartItem = useSelector(state => state.cart.cart)
  const { likedProducts } = useSelector(state => state.products)
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isMore, setIsMore] = useState(false);
  const [isImageOpen, setIsImageOpen] = useState(false);
  const category = product && categories.find(cat => cat.id === product.categoryId);
  const isInCart = product && cartItem.find(item => item.id === product.id) !== undefined;
  const isLiked = product && likedProducts.includes(product.id)


  useEffect(() => {
    const found = products.find((p) => p.id === +id);
    if (found) setProduct(found);
  }, [products, id]);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories]);

  if (!product) return <div>Loading...</div>;

  const percentage = product.discont_price
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0;

  const imageUrl = `${import.meta.env.APP_API_URL}${product.image}`;

  const history = [
    { text: "Main page", to: "/" },
    { text: "All products", to: "/products" },
    { text: category?.title || "Category", to: `/categoriesProduct/${product.categoryId}` },
    { text: product?.title || "Product details" },
  ];

  const getMoreText = (text, length) => {
    return text.slice(0, length);
  };

  const handleAddToCart = () => {
    dispatch(addProductsToCart({ ...product, count: quantity }))
  }

  const handleLikedProducts = () => {
    dispatch(getLikedProducts(product.id))
  }

  return (
    <div className="product container">
      <div className="product__container">
        <NavigationHistory histores={history} />
      </div>

      <div className="product__content">
        <div className="product__image-block">
          <div className="product__image">
            <img
              src={imageUrl}
              alt={product.title}
              onClick={() => setIsImageOpen(true)}
            />
          </div>
        </div>

        <div className="product__info">
          <div className="product__header">
            <h1 className="product__title">{product.title}</h1>
        <div className='product__icons'>
          <div className='product__icons-item'>
            <span
              className={`product__icons-heart-fill ${isLiked ? 'liked' : ''}`}
              onClick={handleLikedProducts}>
              <HiMiniHeart />
            </span>
            <span className={`product__icons-heart-stroke ${isLiked ? 'hidden' : ''}`}>
              <HiOutlineHeart />
            </span>
          </div>
        </div>
          </div>

          <div className="product__price">
            <span className="product__price-current">
              ${product.discont_price || product.price}
            </span>

            {product.discont_price && (
              <>
                <span className="product__price-old">${product.price}</span>
                <span className="product__discount">-{percentage}%</span>
              </>
            )}
          </div>

          <div className="product__controls">
            <div className="product__quantity">
              <button onClick={() => setQuantity((q) => Math.max(q - 1, 1))}>–</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
            <button className={`product__add-button ${isInCart ? 'addeded' : ''}`} onClick={handleAddToCart}>{isInCart ? 'Added' : 'Add to cart'}</button>
          </div>

          <div className={`product__description ${isMore ? "expanded" : ""}`}>
            <h3>Description</h3>
            <p>
              {isMore
                ? product.description
                : `${getMoreText(product.description, 200)}...`}
            </p>

            {product.description.length > 100 && (
              <button
                className="product__read-more"
                onClick={() => setIsMore(!isMore)}
              >
                {isMore ? "Hide description" : "Read more"}
              </button>
            )}
          </div>
        </div>
      </div>

      {isImageOpen && (
        <div className="product__modal" onClick={() => setIsImageOpen(false)}>
          <img
            src={imageUrl}
            alt={product.title}
            className="product__modal-image"
          />
        </div>
      )}
    </div>
  );
};

export default ProductPage;