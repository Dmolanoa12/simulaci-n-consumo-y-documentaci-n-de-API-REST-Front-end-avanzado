const URL = "http://localhost:3000/clientes";

export const obtenerCliente = async () =>{
    const respuesta = await fetch(URL);
    const datos = await respuesta.json();
    return datos;

}

export const crearCliente = async (cliente) =>{
await fetch(URL,{
    method: "POST",
    headers : {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(cliente),
});
};
export const modificarCliente = async (cliente) =>{
await fetch(`${URL}/${id}`,{
    method: "PATCH",
    headers : {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(cliente),
});
};


export const eliminarCliente = async (id)=>{
await fetch(`${URL}/${id}`, {
    method: "DELETE",
});

}

//npx json-server --watch db.json --port 3001


//si no funciona 
//npm install -g json-server