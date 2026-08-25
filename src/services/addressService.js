import api from "./api";

export const addAddress = async(addressData)=>{
    return api.post("/shop/address/add",addressData);
};

export const getAddress = async(userId)=>{
    return api.get(`/shop/address/get/${userId}`);
};

export const updateAddress = async(userId, addressId, addressData)=>{
    return api.put(`/shop/address/update/${userId}/${addressId}`,
         addressData);
};

export const deleteAddress = async (userId, addressId)=>{
    return api.delete(`/shop/address/delete/${userId}/${addressId}`);
};