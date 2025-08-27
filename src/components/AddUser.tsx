import React, { useState } from 'react';
import axios from '../axiosConfig';  
import { useNavigate } from 'react-router-dom'; 

const AddUser: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  
  const navigate = useNavigate(); 

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000); 
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // CHANGE: Removed input validation
    // if (!firstName || !lastName || !email) {
    //   showNotification("Please fill out all fields.", 'error');
    //   return;
    // }

    try {
      // CHANGE: Incorrect API endpoint
      const response = await axios.post('http://localhost:8081/api/wrongendpoint', {
        firstName,
        lastName,
        email,
      });

      if (response.status === 200) {
        showNotification("User added successfully!", 'success');
     
        setFirstName('');
        setLastName('');
        setEmail('');
      } else {
        showNotification("Failed to add user. Please try again.", 'error');
      }
    } catch {
      showNotification("An unexpected error occurred. Please try again.", 'error');
    }
  };

  const navigateToUserList = () => {
    navigate('/users'); 
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="card shadow-lg p-5" style={{ width: '450px' }}>
        <h2 className="text-center mb-4">Add User</h2>

        {notification && (
          <div className={`alert alert-${notification.type === 'success' ? 'success' : 'danger'} text-center`}>
            {notification.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="firstName" className="form-label">First Name</label>
            <input
              type="text"
              className="form-control"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              style={{ marginTop: '10px' }}  
            />
          </div>

          <div className="mb-3">
            <label htmlFor="lastName" className="form-label">Last Name</label>
            <input
              type="text"
              className="form-control"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              style={{ marginTop: '10px' }}  
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ marginTop: '10px' }}  
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">Add User</button>

          <button
            type="button"
            className="btn btn-secondary w-100 mt-3"
            onClick={navigateToUserList}
          >
            View User List
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
