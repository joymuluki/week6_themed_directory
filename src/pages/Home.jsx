import { useState, useEffect } from "react";
import ProfileCard from "../components/ProfileCard";
import { Link } from "react-router-dom";



function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  useEffect(() => {

  async function getUsers() {
    try {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );
     if (!response.ok) {
        throw new Error("Failed to fetch users.");
     }
    const data = await response.json();

    setUsers(data);
  } catch (err){
    setError("Failed to fetch users.");
  } finally {
    setLoading(false);
  }
  }
  getUsers();

}, []);
if (loading) {
  return <h2>Loading users...</h2>;
}
if (error) {
  return <h2>{error}</h2>;
}
const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div className="page">
      <h1>Team Directory</h1>
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid">
        {filteredUsers.map((user) => (
          <div key={user.id} className="cardBox">
            <ProfileCard
  name={user.name}
  role={user.company.name}
  location={user.address.city}
  bio="Team member in our company."
/>

            <Link to={`/profile/${user.id}`}>
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;