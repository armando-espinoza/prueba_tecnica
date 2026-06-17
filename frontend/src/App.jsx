import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/usuarios';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  async function fetchUsuarios() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsuarios(data);
    } catch (err) {
      setError("No se pudo conectar con el servidor");
    }
  }

  async function crearUsuario() {
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setForm({ name: '', email: '' });
      fetchUsuarios();
    } catch (err) {
      setError("Error al crear el usuario");
    }
  }

  async function actualizarUsuario(id) {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setEditando(null);
      setForm({ name: '', email: '' });
      fetchUsuarios();
    } catch (err) {
      setError("Error al editar el usuario");
    }
  }

  async function eliminarUsuario(id) {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchUsuarios();
    } catch (err) {
      setError("Error al eliminar el usuario");
    }
  }

  function seleccionarEdicion(usuario) {
    setEditando(usuario.id);
    setForm({ name: usuario.name, email: usuario.email });
  }

  return (
    <div className="App">

      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Nombre"
      />
      <input
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Email"
      />

      {editando
        ? <button onClick={() => actualizarUsuario(editando)}>Actualizar</button>
        : <button onClick={crearUsuario}>Guardar</button>
      }

      <ul>
        {usuarios.map((usuario) => (
          <li key={usuario.id}>
            {usuario.name} - {usuario.email}
            <button onClick={() => seleccionarEdicion(usuario)}>Editar</button>
            <button onClick={() => eliminarUsuario(usuario.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
