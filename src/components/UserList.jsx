import ProfileCard from "./ProfileCard";
import { Link } from "react-router-dom";

function UserList({ users, search }) {
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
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
  );
}

export default UserList;