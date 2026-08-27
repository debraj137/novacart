import api from "./api"

export const getFeatures = async ()=>{
    return api.get("/common/feature/get");
}