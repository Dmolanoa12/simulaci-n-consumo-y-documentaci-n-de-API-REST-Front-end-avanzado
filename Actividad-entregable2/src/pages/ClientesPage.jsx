import { useEffect, useState } from "react";
import FormularioClientes from "../components/FormularioClientes";
import ListaClientes from "../components/ListaClientes";
import { obtenerCliente , crearCliente,modificarCliente as modificarClienteServices, eliminarCliente as eliminarClienteServices} from "../services/ClientesServices";

function ClientesPage() {
  const [cliente, setCliente] = useState([]);
  const [nombres, setNombre] = useState("");
  const [apellidos, setApellido] = useState("");
  const [identificacion, setIdentificacion] = useState("");
  const [telefono, setTelefono] = useState("");
  const [error, setError] = useState("");
  const [clienteEditando, setClienteEditando]=useState(null);

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try{
      const datos = await obtenerCliente();
      setCliente(datos);
          }catch (error){
            setError("Error al traer los clientes ")
          } 
  };

  const guardarCliente = async (e) => {
    e.preventDefault();
    if (!nombres.trim() || !apellidos.trim()||!identificacion.trim()||!telefono.trim()) {
      setError("Todos los campos son obligatorios");
      return;
    }
    try{
    setError("");
    await crearCliente({
      nombres, 
      apellidos,
      identificacion,
      telefono,
    });
    await cargarClientes();
    setNombre("");
    setApellido("");
    setIdentificacion("");
    setTelefono("");
  } catch (error){
    setError ("no se pudo guardar el cliente");
  }}
  const actualizarClienteHandler = async () => {
  if (!clienteEditando) {
    setError("Seleccione un cliente para actualizar");
    return;
  }

  try {
    await modificarClienteServices(clienteEditando.id, {
      
      nombres,
      apellidos,
      identificacion,
      telefono,
    });

    await cargarClientes();

    
    setClienteEditando(null);
    setNombre("");
    setApellido("");
    setIdentificacion("");
    setTelefono("");

  } catch (error) {
    setError("Error al actualizar");
  }
};



  const eliminarCliente = async (id) => {
    try{
      await eliminarClienteServices(id);
      await cargarClientes();

    }catch (error){
      setError("No se pudo eliminar el cliente");
    }
  };
  const modificarCliente = (cliente) => {
  setClienteEditando(cliente);
  setNombre(cliente.nombres);
  setApellido(cliente.apellidos);
  setIdentificacion(cliente.identificacion);
  setTelefono(cliente.telefono);
};
  

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-12">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              <h2 className="text-center mb-4">Registro de clientes</h2>

              {error && (
                <div className="alert alert-primary text-center">{error}</div>
              )}

              <FormularioClientes
                nombres={nombres}
                setNombre={setNombre}
                apellidos={apellidos}
                setApellido={setApellido}
                identificacion={identificacion}
                setIdentificacion={setIdentificacion}
                telefono={telefono}
                setTelefono={setTelefono}
                guardarCliente={guardarCliente}
                
             
              />

              <ListaClientes
                cliente={cliente}
                eliminarCliente={eliminarCliente}
                modificarCliente={modificarCliente}
                
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientesPage;