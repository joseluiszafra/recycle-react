import { useState, useContext } from "react"
import { Navigate } from "react-router-dom"
import { loginUsuarioAPI } from "../services/usuariosAPISs"
import Header from "../components/Header"
import Contexto from "../context/Contexto"

function Login() {

    let { token, setToken } = useContext(Contexto)
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let [error, setError] = useState(false)

    return token ? <Navigate to="/" /> : <form onSubmit={e => {
        e.preventDefault()
        setError(false)

        loginUsuarioAPI(email, password)
        .then(respuesta => {
            localStorage.setItem("token", respuesta.token)
            setToken(respuesta.token)
        })
        .catch(() => setError(true))
    }}>
        <Header />
        <main>
            <input type="text" placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="password" value={password} onChange={e => setPassword(e.target.value)} />
            {
                error ? <p className="error">email o contraseña incorrectos</p> : null
            }
            <input type="submit" value="login" />
        </main>
    </form>
}

export default Login