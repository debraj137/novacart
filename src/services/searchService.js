import api from "./api"

export const searchProducts = async (keyword)=>{
    return api.get(`/shop/search/${encodeURIComponent(keyword)}`);
};