// src/hooks/useUsers.js
import { useState, useEffect } from "react";
import { getUsers, createUser as apiCreate, updateUser as apiUpdate, deleteUser as apiDelete } from "../services/api";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (payload) => {
    const res = await apiCreate(payload);
    await fetchUsers();
    return res;
  };

  const updateUser = async (id, payload) => {
    const res = await apiUpdate(id, payload);
    await fetchUsers();
    return res;
  };

  const deleteUser = async (id) => {
    await apiDelete(id);
    await fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
};
