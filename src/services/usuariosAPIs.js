const BASE_URL = import.meta.env.VITE_RENDER_URL;

// INICIAR SESIÓN
export async function loginUsuarioAPI(email,password) {
    const respuesta = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        body: JSON.stringify({ email,password }),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (respuesta.status === 200) {
        return respuesta.json();
    }

    throw new Error("Usuario o contraseña incorrectos");
}

// LEER DATOS DEL USUARIO LOGUEADO
export async function leerUsuarioAPI(token) {
    const respuesta = await fetch(`${BASE_URL}/usuario`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (respuesta.status === 200) {
        return respuesta.json();
    }

    throw new Error("Error al obtener los datos del usuario");
}

// CREAR USUARIO
export async function crearUsuarioAPI(datosUsuario) {
    const respuesta = await fetch(`${BASE_URL}/usuarios/nuevo`, {
        method: "POST",
        body: JSON.stringify(datosUsuario),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (respuesta.status === 201) {
        return respuesta.json();
    }

    throw new Error("Error al crear el usuario");
}

// ACTUALIZAR USUARIO
export async function actualizarUsuarioAPI(id,datosActualizados,token) {
    const respuesta = await fetch(`${BASE_URL}/usuarios/actualizar/${id}`, {
        method: "PATCH",
        body: JSON.stringify(datosActualizados),
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (respuesta.status === 204) {
        return true;
    }

    throw new Error("Error al actualizar el usuario");
    
}

// BORRAR USUARIO
export async function borrarUsuarioAPI(id,token) {
    const respuesta = await fetch(`${BASE_URL}/usuarios/borrar/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (respuesta.status === 204) {
        return true;
    }

    throw new Error("Error al borrar el usuario");
}