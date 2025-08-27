import React from 'react';
import { formatDate, formatTime } from '../utils/dateUtils';

// CHANGE: Added component to display user profile
const UserProfile: React.FC<{ user: { firstName: string; lastName: string; email: string; createdAt: Date } }> = ({ user }) => {
  return (
    <div className="user-profile">
      <h2>{`${user.firstName} ${user.lastName}`}</h2>
      <p>Email: {user.email}</p>
      <p>Joined: {formatDate(user.createdAt)} at {formatTime(user.createdAt)}</p>
    </div>
  );
};

export default UserProfile;