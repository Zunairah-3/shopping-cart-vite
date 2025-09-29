import "../styles/ProductDetail.css";

const ProductDetail = ({ product, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="product-detail">
      <h2>{product.name}</h2>
      <p className="product-price">Price: ${product.price}</p>
      <p className="product-description">
        {product.description || "This is a great product!"}
      </p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductDetail;
