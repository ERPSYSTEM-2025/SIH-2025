// src/pages/Home.js
import React, { useEffect, useState } from "react";
import api from "../api/api";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

function Home() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Flask + React + Supabase</h1>
      <UserForm onUserAdded={fetchUsers} />
      <UserList users={users} />
    </div>
  );
}

export default Home;
