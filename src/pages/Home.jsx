import { useEffect, useState } from "react";

import { getProducts } from "../services/productService";
import { getFeatures } from "../services/featureService";

function Home() {
  const [products, setProducts] = useState([]);
  const [features, setFeatures] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        setIsLoading(true);
        setError("");

        const [productResponse, featureResponse] =
          await Promise.all([
            getProducts(),
            getFeatures(),
          ]);

        console.log(
          "HOME PRODUCTS:",
          productResponse
        );

        console.log(
          "HOME FEATURES:",
          featureResponse
        );

        setProducts(
          productResponse?.data || []
        );

        setFeatures(
          featureResponse?.data || []
        );
      } catch (error) {
        console.error(
          "HOME DATA ERROR:",
          error
        );

        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadHomeData();
  }, []);

  if (isLoading) {
    return (
      <div>
        <h1>Loading NovaCart...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>NovaCart</h1>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <section>
        <h1>Welcome to NovaCart</h1>

        <p>
          Discover our latest products.
        </p>
      </section>

      <section>
        <h2>Products</h2>

        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div>
            {products.map((product) => (
              <div key={product._id}>
                <h3>{product.title}</h3>

                <p>
                  ₹{product.price}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>Features</h2>

        {features.length === 0 ? (
          <p>No features found.</p>
        ) : (
          <div>
            {features.map((feature) => (
              <div key={feature._id}>
                <p>
                  {feature.title}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;