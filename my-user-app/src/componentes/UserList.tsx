import React, { useState, useEffect } from 'react';
import "./UserList.css"; // Importamos los estilos

export interface User {
  name: string;
  age: number;
}

interface UserListProps {
  users: User[];
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  const [sortedUsers, setSortedUsers] = useState<User[]>([]);

  useEffect(() => {
    const sorted = [...users].sort((a, b) => a.name.localeCompare(b.name));
    setSortedUsers(sorted);
  }, [users]);

  return (
    <ol className="user-list">
      {sortedUsers.map((user, index) => (
        <li key={index} className="user-item">
          <span className="user-name">{user.name}</span>
          <span className="user-age">{user.age} años</span>
        </li>
      ))}
    </ol>
  );
};

export default UserList;
