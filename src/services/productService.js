import api from "./api";

export const getProducts = async (params = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  });

  const queryString = query.toString();

  return api.get(
    `/shop/products/get${queryString ? `?${queryString}` : ""}`
  );
};

export const getProductById = async (productId) => {
  return api.get(`/shop/products/get/${productId}`);
};