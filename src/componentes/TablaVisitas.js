import './TablaVisitas.css'

function TablaVisitas({ visitas, mostrarSoloActivas, onRegistrarSalida }){

        //Filtrar las visitas según el estado del checkbox
        const VisitasFiltradas = mostrarSoloActivas 
            ? visitas.filter(visita => !visita.horaSalida) 
            : visitas;

return (
    <div className="tabla-contenedor">
        <table className="tabla-visitas">
            {/* Encabezado de la tabla */}
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Documento</th>
                    <th>Motivo</th>
                    <th>Entrada</th>
                    <th>Salida</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            {/* Cuerpo de la tabla con los datos de las visitas*/}
            <tbody>
                {VisitasFiltradas.map(visita => (
                    <tr key={visita.id}>
                        <td>{visita.nombreCompleto}</td>
                        <td>{visita.documento}</td>
                        <td>{visita.motivo}</td>
                        <td>{visita.horaEntrada}</td>
                        <td>{visita.horaSalida || '-'}</td>
                        <td>
                            {/* Mostrar botón de salída solo si la visita no ha terminado */}
                            {!visita.horaSalida && (
                                <button
                                    onClick={() => onRegistrarSalida(visita.id)}
                                    className="boton-salida"
                                >
                                    Registrar Salida
                                </button>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
}

export default TablaVisitas;