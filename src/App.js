import {useState, useEffect } from 'react';
import FormularioVisita from './componentes/FormularioVisita';
import TablaVisitas from './componentes/TablaVisitas';
import './App.css';

function App() {
  //Estado para almacenar todas las visitas, inicialmente desde localStorage
  const [visitas, setVisitas] = useState(() => {
    const visitasGuardadas = localStorage.getItem('visitas');
    return visitasGuardadas ? JSON.parse(visitasGuardadas) : [];
  });

  //Estado para controlar el filtro de visitas activas
  const [mostrarSoloActivas, setMostrarSoloActivas] = useState(false);

  //Efecto para guardar las visitas en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem('visitas', JSON.stringify(visitas));
  }, [visitas]);

  //Función para agregar una nueva visita
  const agregarVisita = (nuevaVisita) => {
    setVisitas([...visitas, {...nuevaVisita, id: Date.now() }]);
  };

//Función para registrar la salida de un visitante
  const registrarSalida = (id) => {
    setVisitas(visitas.map (visita =>
      visita.id === id 
      ? {...visita, horaSalida: new Date().toLocaleString() }
      : visita
    ));
  };

// Función para borrar todo el historial de visitas
  const borrarHistorial = () => {
    if (window.confirm('¿Estás seguro de que desea borrar todo el historial de visitas?')) {
      setVisitas([]);
      localStorage.removeItem('visitas');
    }
  };

  return(
    <div className="contenedor">
      <h1>Registro de Visitas</h1>
      {/*Componente de formulario para registrar nuevos visitantes */}
      <FormularioVisita onAgregarVisita={agregarVisita} />
      {/* Control de filtro para visitantes activos */}
      <div className="filtro">
        <label>
          <input
            type="checkbox"
            checked={mostrarSoloActivas}
            onChange={(e) => setMostrarSoloActivas(e.target.checked)}
          />
          Mostrar solo visitas activas
        </label>
    </div>

    {/*Tabla que muestra todos los visitantes */}
    <TablaVisitas 
      visitas={visitas}
      mostrarSoloActivas={mostrarSoloActivas}
      onRegistrarSalida={registrarSalida}
    />

    {/* Botón para borrar todo el historial */}
    <button 
      className="boton-borrar" 
      onClick={borrarHistorial}
    >
      Borrar Historial de Visitas
    </button>
  </div>
  );
}

export default App;
