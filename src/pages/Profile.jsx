import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function Profile() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUser() {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      const data = await response.json();

      setUser(data);
      setLoading(false);
    }

    getUser();
  }, [id]);

  if (loading) {
    return <h2>Loading profile...</h2>;
  }

  return (
    <div className="profile">
      <h1>{user.name}</h1>

      <p><b>Email:</b> {user.email}</p>

      <p><b>Phone:</b> {user.phone}</p>

      <p><b>Company:</b> {user.company.name}</p>

      <p><b>Website:</b> {user.website}</p>

      <p><b>City:</b> {user.address.city}</p>
    </div>
  );
}

export default Profile;