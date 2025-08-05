import { Link } from 'react-router-dom';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <img src={user.image} alt={user.firstName} />
      <h3>{user.firstName} {user.lastName}</h3>
      <p>Email: {user.email}</p>
      <Link to={`/user/${user.id}`}>View Details</Link>
    </div>
  );
};

export default UserCard;