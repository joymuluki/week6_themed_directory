import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import UserList from "../components/UserList";
import ProfileCard from "../components/ProfileCard";
import ThemeButton from "../components/ThemeButton";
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

  return (
    <div className="page">
      <h1>Team Directory</h1>
      <ThemeButton />
      <SearchBar
  search={search}
  setSearch={setSearch}
/>
      <UserList
  users={users}
  search={search}
/>
      
    </div>
  );
}

export default Home;