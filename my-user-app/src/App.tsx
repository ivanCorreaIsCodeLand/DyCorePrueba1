import UserList, { type User } from "./componentes/UserList";
import "./App.css"; // Importamos los estilos

function App() {
  const users: User[] = [
    { name: "Carlos", age: 28 },
    { name: "Ana", age: 25 },
    { name: "Beatriz", age: 30 },
    { name: "David", age: 22 },
    { name: "Elena", age: 27 },
    { name: "Fernando", age: 35 },
    { name: "Raúl", age: 36 },
    { name: "Oscar", age: 33 },
    { name: "Sofía", age: 20 },
    { name: "Miguel", age: 32 },
    { name: "Ximena", age: 40 },
    { name: "Héctor", age: 29 },
    { name: "Isabel", age: 31 },
    { name: "Laura", age: 23 },
    { name: "Diego", age: 46 },
    { name: "Nora", age: 21 },
    { name: "Patricia", age: 34 },
    { name: "Tomás", age: 37 },
    { name: "Gabriela", age: 24 },
    { name: "Javier", age: 26 },
    { name: "Cecilia", age: 45 },
    { name: "Fabiola", age: 48 },
    { name: "Úrsula", age: 38 },
    { name: "Víctor", age: 39 },
    { name: "Yolanda", age: 41 },
    { name: "Zoe", age: 42 },
    { name: "Álvaro", age: 43 },
    { name: "Berta", age: 44 },
    { name: "Esteban", age: 47 },
    { name: "Guillermo", age: 49 },
    { name: "Hilda", age: 50 }
  ];

  return (
    <div className="app-container">
      <h1>Prueba Tecnica FrontEnd Ivan Sala</h1>
      <h2>Lista de Usuarios</h2>

      <p>
        Tarea 1: Crear un componente funcional en React que reciba una lista de objetos de
        usuarios (con nombre y edad) y renderice una lista ordenada con los nombres.
      </p>
      <p>
        Requisitos: <br />
        - La lista de usuarios debe ser pasada como una prop al componente. <br />
        - El componente debe ordenar los nombres alfabéticamente antes de renderizarlos. <br />
        - Implementar con hooks de estado si es necesario <br />
        - En el codigo de App.tsx esta definida la lista de nombres desordenada.
      </p>

      <UserList users={users} />
    </div>
  );
}

export default App;
