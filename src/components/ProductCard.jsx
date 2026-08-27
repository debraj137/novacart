import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const hasSalePrice =
    product.salePrice &&
    product.salePrice < product.price;

  return (
    <article>
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image}
          alt={product.title}
        />
      </Link>

      <div>
        <p>{product.category}</p>

        <h3>
          <Link to={`/product/${product._id}`}>
            {product.title}
          </Link>
        </h3>

        <p>
          {hasSalePrice ? (
            <>
              <span>
                ₹{product.salePrice}
              </span>

              <span>
                ₹{product.price}
              </span>
            </>
          ) : (
            <span>
              ₹{product.price}
            </span>
          )}
        </p>

        <p>
          ⭐ {product.averageReview || 0}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;