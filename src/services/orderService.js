import api from "./api";

export const createOrder = async (orderData)=>{
    return api.post("/shop/order/create", orderData);
};

export const getOrders = async (userId)=>{
    return api.get(`/shop/order/list/${userId}`);
};

export const getOrderDetails = async(orderId)=>{
    return api.get(`/shop/order/details/${orderId}`);
};