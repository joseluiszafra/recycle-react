const BASE_URL = import.meta.env.VITE_VERCEL_URL;

export async function loginUsuarioAPI(email, password) {
    const respuesta = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (respuesta.status == 200) {
        return respuesta.json()
    }
    
    throw new Error("Usuario o contraseña incorrectos");
    
}

export async function crearUsuarioAPI(datosUsuario) {
    const respuesta = await fetch(`${BASE_URL}/usuarios/nuevo`, {
        method: "POST",
        body: JSON.stringify(datosUsuario),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (respuesta.status == 201) {
        return respuesta.json()
    }
    
        throw new Error("Error al crear el usuario");
}