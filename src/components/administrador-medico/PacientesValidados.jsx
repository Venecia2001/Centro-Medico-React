import React from "react";
import { useReducer, useRef } from "react";

const initialState = [];

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { id: state.length, title: action.title }];

    case "remove_list":
      return state.filter((_, index) => index !== action.index);

    default:
      return state;
  }
}

function PacientesValidados() {
  const nuevaPalabra = useRef();
  const [tasks, dispatch] = useReducer(reducer, initialState);

  console.log("este componente que es lo q");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: "add",
      title: nuevaPalabra.current.value,
    });
  };

  return (
    <div className="pacientesSuscritos">
      <h2>Bienvenido Admin!</h2>
      <form action="" onSubmit={handleSubmit}>
        <input type="" ref={nuevaPalabra} />
        <input type="submit" value="ENVIAR" />
      </form>
      <div>
        {tasks &&
          tasks.map((task, index) => (
            <div key={index}>
              <p>{task.title}</p>
              <button onClick={() => dispatch({ type: "remove_list", index })}>
                Eliminar
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default PacientesValidados;
