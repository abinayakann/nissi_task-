import React from 'react';
import { Link } from 'react-router-dom';
import '../index.css';
import BackButton from '../components/BackButton';

const Home = () => {
  return (
    <div className="center-container">
      <h1>Welcome to the User Dashboard</h1>
      <p>Select a page to continue:</p>
      <Link to="/display"><h5>Go to Display Page</h5></Link> | <Link to="/input"><h5>Go to Input Data </h5> </Link>
      <BackButton/>
    </div>
  );
};

export default Home;