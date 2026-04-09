import { Data } from "../data/listuser";
import { useEffect, useState } from "react";

const Ex1 = () => {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(Data);
  }, []);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleSumbit = (e) => {
    e.preventDefault();
    if (name) {
      const nuevoUsuario = {
        id: users.length + 1,
        name: name,
      };
      setUsers([...users, nuevoUsuario]);
      setName("");
    }
  };

  const handleDelete = (id) => {
    const UserActualizados = users.filter((user) => user.id !== id);
    setUsers(UserActualizados);
  };

  return (
    <div>
      <form className="form" onSubmit={handleSumbit}>
        <h4>Afegir usuari</h4>
        <div className="form-row">
          <label htmlFor="name" className="form-label">
            Nom
          </label>
          <input
            type="text"
            className="form-input"
            id="name"
            value={name}
            onChange={handleNameChange}
          />
        </div>
        <button type="submit" className="btn btn-block">
          Envia
        </button>
      </form>
      <ul>
        {users.map((user) => {
          const { id, name } = user;
          return (
            <li key={id}>
              {name}
              <button onClick={() => handleDelete(id)}>Elimina</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default Ex1;
