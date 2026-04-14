import { useEffect, useState } from "react";
import Card from "./components/Card";
import Form from "./components/Form";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch API
  useEffect(() => {
    fetch("http://localhost:3001/vehicles")
      .then((res) => res.json())
      .then((data) => {
        setVehicles(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch data");
        setLoading(false);
      });
  }, []);

  // Search + Sort
  useEffect(() => {
    let data = vehicles.filter((v) =>
      v.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "price") {
      data.sort((a, b) => a.price - b.price);
    } else if (sort === "name") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFiltered(data);
  }, [search, sort, vehicles]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <h1>Vehicle Dashboard</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search vehicle..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Sort */}
      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="price">Sort by Price</option>
        <option value="name">Sort by Name</option>
      </select>

      {/* Grid */}
      <div className="grid">
        {filtered.map((v) => (
          <Card key={v.id} vehicle={v} />
        ))}
      </div>

      <hr />

      {/* Form Section */}
      <h2>User Form</h2>
      <Form />
    </div>
  );
}

export default App;