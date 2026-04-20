function FormularioClientes({
  nombres,
  setNombre,
  apellidos,
  setApellido,
  identificacion,
  setIdentificacion,
  telefono,
  setTelefono,
  guardarCliente,
  actualizarCliente,
  clienteEditando,
}) {
  return (
    <form onSubmit={guardarCliente} className="mb-4">
      <div className="row g-3">
        <div className="col-md-5">
          <label className="form-label">Nombre del producto</label>
          <input
            type="text"
            className="form-control"
            value={nombres}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Teclado"
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Apellidos</label>
          <input
            type="text"
            className="form-control"
            value={apellidos}
            onChange={(e) => setApellido(e.target.value)}
            placeholder="Ej: Romero"
          />
        </div>
        <div className="col-md-5">
          <label className="form-label">Identificacion Cliente</label>
          <input
            type="text"
            className="form-control"
            value={identificacion}
            onChange={(e) => setIdentificacion(e.target.value)}
            placeholder="Ej: 12345678"
          />
        </div>
        <div className="col-md-5">
          <label className="form-label">Telefono cliente</label>
          <input
            type="text"
            className="form-control"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Ej: 30000000"
          />
        </div>

        <div className="col-md-3 d-flex align-items-end">
          <button type="submit" className="btn btn-danger ">
            Guardar
          </button>
        </div>
        <div className="col-md-3 d-flex align-items-end">
          <button
          type="button"
          className="btn btn-danger"
          onClick={actualizarCliente}
>
           Actualizar
          </button> 
        </div>
      </div>
    </form>
  );
}

export default FormularioClientes;