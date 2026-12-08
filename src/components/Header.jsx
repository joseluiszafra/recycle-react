import { useState, useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import Contexto from "../context/Contexto"
import recycleLogo from "../media/recycle.svg"

function Header() {
    let { token, setToken } = useContext(Contexto)
    let [menuAbierto, setMenuAbierto] = useState(false)
    let navigate = useNavigate()

    let cerrarSesion = () => {
        localStorage.removeItem("token")
        setToken("")
        setMenuAbierto(false)
        navigate("/")
    }

    return <>
        <header>
            <Link to="/"><img src={recycleLogo} alt="logo" /></Link>
            <nav>
                <ul>
                    <li><Link to="/">Inicio</Link></li>
                    <li><Link to="/add">Vender producto</Link></li>

                    {token ? <>
                        <li className="menu-cuenta">
                            <button type="button" onClick={() => setMenuAbierto(!menuAbierto)} >
                                Mi cuenta
                            </button>

                            {menuAbierto && (
                                <ul className="desplegable">
                                    <li>
                                        <Link to="/my-products" onClick={() => setMenuAbierto(false)}>
                                            Ver mis productos
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/my-account" onClick={() => setMenuAbierto(false)}>
                                            Mis datos
                                        </Link>
                                    </li>
                                    <li>
                                        <button type="button" onClick={cerrarSesion}>
                                            Cerrar sesión
                                        </button>
                                    </li>
                                </ul>
                            )}
                        </li>
                    </> : <>
                        <li><Link to="/login">Iniciar sesión</Link></li>
                        <li><Link to="/add-user">Crear usuario</Link></li>
                    </>}
                </ul>
            </nav>
        </header>
    </>
}

export default Header