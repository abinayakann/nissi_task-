import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../index.css';
import { getAllUsers } from '../services/api';
import BackButton from '../components/BackButton';

const DisplayData = () => {
  const [users, setUsers] = useState([]);
  const Navigate = useNavigate

  useEffect(() => {
    getAllUsers().then (setUsers);
  }, []);

  return (
    <div className="center-container">
      <h1>Users</h1>
      {users.map(user => (
        <div key={user.id}
        className='user-card'>
          <Link to={`/user/${user.id}`}>
            {user.firstName} {user.lastName}
          </Link>
        </div>
      ))}
    <BackButton/>
    </div>
  );
};

export default DisplayData;