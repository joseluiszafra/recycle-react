const BASE_URL = import.meta.env.VITE_VERCEL_URL;

console.log(BASE_URL);

//IMPORTAR TODOS LOS PRODUCTOS
export async function obtenerProductos() {
    const respuesta = await fetch(`${BASE_URL}/productos`);

    if (respuesta.status == 200) {
        return respuesta.json()
    }
    
    throw new Error("Error al obtener los productos");
}

// IMPORTAR UN PRODUCTO ESPECIFICO
export async function obtenerProducto(id) {
    const respuesta = await fetch(`${BASE_URL}/productos/${id}`);

    if (respuesta.status == 200) {
        return respuesta.json()
    }
    
    throw new Error("Error al obtener el producto");
}

// IMPORTAR PRODUCTOS DE UN USUARIO
export async function obtenerMisProductos(token) {
    const respuesta = await fetch(`${BASE_URL}/productosDeUsuario`,{
                headers : {
                    "Authorization" : `Bearer ${token}`
                }
            });

    if (respuesta.status == 200) {
        return respuesta.json()
    }
    
    throw new Error("Error al obtener los productos");
}

// CREAR
export async function crearProductoAPI(datosProducto, token) {
    const respuesta = await fetch(`${BASE_URL}/productos/nuevo`, {
        method: "POST",
        body: JSON.stringify(datosProducto),
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (respuesta.status == 201) {
        return respuesta.json()
    }
    
    throw new Error("Error al obtener los productos");
}

// ACTUALIZAR
export async function actualizarProductoAPI(id, datosActualizados, token) {
    const respuesta = await fetch(`${BASE_URL}/productos/actualizar/${id}`, {
        method: "PATCH",
        body: JSON.stringify(datosActualizados),
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if(respuesta.status == 204){
        return true
    }

    throw new Error("Error al borrar el producto");
}

// BORRAR
export async function borrarProductoAPI(id, token) {
    const respuesta = await fetch(`${BASE_URL}/productos/borrar/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if(respuesta.status == 204){
        return true
    }

    throw new Error("Error al borrar el producto");
}