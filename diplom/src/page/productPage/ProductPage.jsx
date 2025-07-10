import { useParams } from "react-router";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { AiOutlineHeart } from "react-icons/ai";
import NavigationHistory from "../../components/sections/NavigationHistory";
//import '../../components/sections/Sections.scss'
import "./ProductPage.scss";
//import "../../App.scss"

const ProductPage = () => {
  const { id } = useParams();
  const products = useSelector((state) => state.products.products);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const found = products.find((p) => p.id === +id);
    if (found) setProduct(found);
  }, [products, id]);

  if (!product) return <div>Loading...</div>;

  const percentage = product.discont_price
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0;

   const imageUrl = `${import.meta.env.APP_API_URL}${product.image}`;
   
   const history = [
      {
        text: "Main page",
        to: "/"
      },
      {
        text: "All products",
        to: "/products"
      },
      {
        text: product?.title || "Product details"
      }
    ];
    

  return (
     <div className="productPage container">
         <NavigationHistory histores={history} />
      <div className="productPage__wrapper">
        <div className="productPage__left">
          <div className="productPage__image">
            <img src={imageUrl} alt={product.title} />
          </div>
        </div>

        <div className="productPage__right">
          <div className="productPage__title-block">
            <h1 className="productPage__title">{product.title}</h1>
            <div className="productPage__heart">
              <AiOutlineHeart />
            </div>
          </div>

          <div className="productPage__price">
  {product.discont_price ? (
    <>
      <span className="productPage__price-current">${product.discont_price}</span>
        <span className="productPage__price-old">${product.price}</span>
        <span className="productPage__percentage">-{percentage}%</span>

    </>
  ) : (
    <span className="productPage__price-current">${product.price}</span>
  )}
</div>


          <div className="productPage__controls">
            <div className="productPage__quantity">
              <button onClick={() => setQuantity((q) => Math.max(q - 1, 1))}>–</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>

            <button className="productPage__add-to-cart">Add to cart</button>
          </div>

          <div className="productPage__description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
