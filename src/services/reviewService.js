import api from "./api"

export const addReview = async (reviewData)=>{
    return api.post("/shop/review/add", reviewData);
};

export const getProductReviews = async (productId)=>{
    return api.get(`/shop/review/${productId}`);
};