import React, { useState } from "react";
import { useUsers } from "../hooks/useUsers";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

export default function Users() {
  const { users, load, createUser, updateUser, deleteUser } = useUsers();
  const [editingUser, setEditingUser] = useState(null);

  const handleSubmit = async (form) => {
    if (editingUser) {
      await updateUser(editingUser.id, form);
      setEditingUser(null);
    } else {
      await createUser(form);
    }

    await load();
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que quieres eliminar este usuario?")) return;
    await deleteUser(id);
    await load();
  };

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-4">
          <UserForm onSubmit={handleSubmit} editingUser={editingUser} />
        </div>

        <div className="col-md-8">
          <h3>Usuarios</h3>
          <UserList users={users} onEdit={setEditingUser} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
}
