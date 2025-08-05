import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../index.css';
import { getAllUsers } from '../services/api';
import { getUserById } from '../services/api';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const Navigate = useNavigate;

  useEffect(() => {
    getAllUsers(id).then(data => {
        console.log("User detail fetched:",data);
        setUser(data);
    });
  }, [id]);

  useEffect(() => {
    getUserById(id).then(setUser);
  }, [id]);
  if (!id) {
     if (!user) {
    return <div className="page-container"><p>Loading...</p></div>;
  }
}

  return (
    <div className="center-container">
      <h1>User Details</h1>
      <p><strong>Full Name:</strong> {user.firstName} {user.lastName}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <p><strong>Gender:</strong> {user.gender}</p>
      <p><strong>BirthDate:</strong>{user.birthdate}</p>
      <BackButton/>
    </div>
  );
};

export default UserDetails;