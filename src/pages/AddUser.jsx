import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { crearUsuarioAPI } from "../services/usuariosAPISs"
import Header from "../components/Header"


function  AddUser(){

    let [usuarios,setUsuarios] = useState([])
    const navigate = useNavigate()

    function crearUsuario(objUsuario) {
        setUsuarios([...usuarios,objUsuario])
    }

    let [nombre,setNombre] = useState("")
    let [apellido,setApellido] = useState("")
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")
    let [avatar,setAvatar] = useState("")
    let [rol,setRol] = useState("")
    let [error, setError] = useState(null)
    
    return <>
            <Header />
            <main>
                <form onSubmit={ e => {
                    e.preventDefault()
                    
                    return crearUsuarioAPI({nombre,apellido,email,password,avatar,rol})
                    .then( respuesta => {
                        crearUsuario({
                            _id : respuesta.id,
                            nombre,apellido,email,password,avatar,rol
                        })
                        navigate("/", { replace: true })
                    })
                    .catch(() => setError("No se pudo crear el usuario. Inténtalo de nuevo."))
                    

                } }>
                    <input type="text" placeholder="nombre" value={nombre} onChange={ e => setNombre(e.target.value) } required/>
                    <input type="text" placeholder="apellido" value={apellido} onChange={ e => setApellido(e.target.value) } required/>
                    <input type="email" placeholder="email" value={email} onChange={ e => setEmail(e.target.value) } required/>
                    <input type="password" placeholder="password" value={password} onChange={ e => setPassword(e.target.value) } required/>
                    <input type="url" placeholder="avatar" value={avatar} onChange={ e => setAvatar(e.target.value) }/>
                    <input type="text" placeholder="rol" value={rol} onChange={ e => setRol(e.target.value) } required/>
                    
                    <input type="submit" value="Crear Usuario" />
                </form>
                
                {error && <p className="error">{error}</p>}
            </main>
            </>
}

export default AddUser