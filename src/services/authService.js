import api from "./api"

export const registerUser = async (userData)=>{
    return api.post("/auth/register", userData);
};

export const loginUser = async (credentials)=>{
    return api.post("/auth/login", credentials);
}

export const logoutUser = async ()=>{
    return api.post("/auth/logut");
}

export const checkAuth = async ()=>{
    return api.get("/auth/check-auth");
}