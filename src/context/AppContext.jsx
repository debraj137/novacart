import { createContext, useContext, useEffect, useState } from "react";
import {
  checkAuth,
  loginUser,
  logoutUser,
} from "../services/authService";
const AppContext = createContext(null);

export function AppProvider({children}){
    const [user,setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const checkUserAuth = async ()=>{
        try {
            const response = await checkAuth();

            if(response.success){
                setUser(response.user);
                setIsAuthenticated(true);
            }
            else{
                setUser(null);
                setIsAuthenticated(false);
            }
        } catch (error) {
            setUser(null);
            setIsAuthenticated(false);
        }
        finally{
            setIsLoading(false);
        }
    };

    const logout = async ()=>{
        try{
            await loginUser();
        }
        finally{
            setUser(null);
            setIsAuthenticated(false);
        }
    };

    useEffect(()=>{
        checkUserAuth()
    },[])

    const value = {
        user, setUser, isAuthenticated, isLoading, checkUserAuth, logout
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext(){
    const context = useContext(AppContext);
    if(!context){
        throw new Error(
            "useAppContext must be used inside AppProvider"
        );
    }
    return context;
}