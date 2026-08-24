const API_URL = import.meta.env.VITE_API_BASE_URL;

function App() {
  return ( 
    <div>
      <h1>Novacart</h1>
      <p>Frontend rebuilding working</p>
      <p>{API_URL}</p>
    </div>
   );
}

export default App;