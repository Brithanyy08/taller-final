import { useState, useEffect } from "react";

export default function UserForm({ onSubmit, editingUser }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    if (editingUser) {
      setForm({
        name: editingUser.name,
        email: editingUser.email,
        password: "",
      });
    } else {
      setForm({ name: "", email: "", password: "" });
    }
  }, [editingUser]); 

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <form className="card p-3" onSubmit={handleSubmit}>
      <h4 className="mb-3">
        {editingUser ? "Editar Usuario" : "Crear Usuario"}
      </h4>

      <input
        className="form-control mb-2"
        placeholder="Nombre"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        className="form-control mb-2"
        placeholder="Contraseña"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required={!editingUser}
      />

      <button className="btn btn-success">Guardar</button>
    </form>
  );
}

