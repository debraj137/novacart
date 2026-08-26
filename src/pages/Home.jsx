import { useAppContext } from "../context/AppContext";

function Home() {
  const { user, isAuthenticated, isLoading } = useAppContext();
  if (isLoading) return <h1>Checking Authentication...</h1>;
  return (
    <div>
      <h1>Novacart Home</h1>
      <p>Authenticated: {isAuthenticated ? "Yes" : "No"}</p>

      <p>User: {user ? user.userName : "Not logged in"}</p>
    </div>
  );
}

export default Home;
