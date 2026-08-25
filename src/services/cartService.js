import api from "./api"

export const addToCart = async (cartData)=>{
    return api.post("/shop/cart/add", cartData);
};

export const getCart = async(userId)=>{
    return api.get(`/shop/cart/get/${userId}`);
};

export const updateCart = async(cartData)=>{
    return api.put("/shop/cart/update-cart",cartData);
};

export const removeFromCart = async(userId, productId)=>{
    return api.delete(`/shop/cart/${userId}/${productId}`);
}