function ListaClientes({ cliente, eliminarCliente, modificarCliente}) {
  return (
    <div>
      <h4 className="mb-3">Listado de Clientes</h4>

      <div className="table-responsive">
        <table className="table table-lg table-hover align-middle ">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Apellidos</th>
              <th>identificacion</th>
              <th>telefono</th>
              <th className="text-center">Acción</th>
            </tr>
          </thead>
          <tbody>
            {cliente.length > 0 ? (
              cliente.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.nombres}</td>
                  <td>{cliente.apellidos}</td>
                  <td>{cliente.identificacion}</td>
                  <td>{cliente.telefono}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => eliminarCliente(cliente.id)}
                    >
                      Eliminar
                    </button>
                    
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => modificarCliente(cliente)}
                    >
                      Modificar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  No hay clientes registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListaClientes;