import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function Navbar() {
    const navigate = useNavigate();
    const {user, isAuthenticated, logout}  = useAppContext();

    const handleLogout = async ()=>{
        await logout();
        navigate("/logout");
    }
    return ( 
        <header>
            <nav>
                <Link to="/">Novacart</Link>
                <div>
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/cart">Cart</Link>
                    {isAuthenticated ? (
                        <>
                        <Link to="/orders">My Orders</Link>
                        <span>Hello, {user.userName}</span>
                        <button type="button" onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
     );
}

export default Navbar;