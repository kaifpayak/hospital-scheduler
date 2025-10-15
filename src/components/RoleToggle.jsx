import React from 'react';

export const RoleToggle = ({ role, onRoleChange }) => {
  return (
    <div className="role-toggle">
      <label htmlFor="role-select">View as:</label>
      <select 
        id="role-select" 
        value={role} 
        onChange={(e) => onRoleChange(e.target.value)}
        className="role-select"
      >
        <option value="frontDesk">Front Desk Staff</option>
        <option value="doctor">Doctor</option>
      </select>
    </div>
  );
};
