import {useState} from 'react';
import './FormularioVisita.css';

function Formulariovisita({ onAgregarVisita }) {
    //Estado para manejar los datos del formulario
    const [datosVisita, setDatosVisita] = useState({
        nombreCompleto: '',
        documento: '',
        motivo: '',
    });    
    
    //Función que maneja el envio del formulario
    const manejarEnvio = (e) => {
        e.preventDefault();
        //Agregar la visita con la hora actual de entrada
        onAgregarVisita({
            ...datosVisita,
            horaEntrada: new Date().toLocaleString(),
            horaSalida: null                                        
    });

    //Limpiar el formulario
    setDatosVisita({    
        nombreCompleto: '',
        documento: '',
        motivo: ''
    });
    };

    //Funcion que maneja los cambios en los campos del formulario
    const manejarCambio = (e) => {
        const {name, value} = e.target;
        setDatosVisita(prev =>({
            ...prev,
            [name]: value
        }));
    }

return(
     <form onSubmit={manejarEnvio} className="formulario">
        {/*Campo para el nombre completo*/}
        <div className="campo">
            <label>Nombre Completo:</label>
            <input 
                type="text" 
                name="nombreCompleto" 
                value={datosVisita.nombreCompleto} 
                onChange={manejarCambio} 
                required
            />
        </div>

        {/*Campo para el documento*/}
        <div className="campo">
            <label>Documento:</label>
            <input 
                type="text" 
                name="documento" 
                value={datosVisita.documento} 
                onChange={manejarCambio} 
                required
            />
        </div>

        {/*Campo para el motivo de la visita*/} 
        <div className="campo">
            <label>Motivo de la Visita:</label>
            <textarea
                name="motivo" 
                value={datosVisita.motivo} 
                onChange={manejarCambio} 
                required
            />
        </div>

        {/*Botón para enviar el formulario*/}
        <button type="submit">Registrar Visita</button>
     </form>
    );
}

export default Formulariovisita;