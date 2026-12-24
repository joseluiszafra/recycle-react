import { useState,useContext } from "react"
import { Link,useNavigate } from "react-router-dom"
import { RiUser3Line } from "@remixicon/react";
import Contexto from "../context/Contexto"
import recycleLogo from "../media/recycle.svg"


function Header() {
    let { token,setToken,avatar,setAvatar } = useContext(Contexto)
    let [menuAbierto,setMenuAbierto] = useState(false)
    let navigate = useNavigate()

    let cerrarSesion = () => {
        localStorage.removeItem("token")
        setToken("")
        localStorage.removeItem("avatar")
        setAvatar("")
        setMenuAbierto(false)
        navigate("/")
    }

    return <>
        <header className="header">
            <div className="header__container block">
                <Link to="/"><img src={recycleLogo} alt="logo" className="header__logo"/></Link>
                <nav>
                    <ul className="header__menu">
                        {token ? <>
                            <li className="header__menu-cuenta">
                                <img
                                    src={avatar ? avatar : "https://res.cloudinary.com/d2cscfkk/image/upload/v1797803028/user_3.png"}
                                    alt="Avatar"
                                    className="header__menu-user"
                                    onClick={() => setMenuAbierto(!menuAbierto)}
                                />

                                {menuAbierto && (
                                    <ul className="header__menu-desplegable">
                                        <li>
                                            <Link to="/my-products" onClick={() => setMenuAbierto(false)} className="desplegable__item">
                                                Ver mis productos
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/my-account" onClick={() => setMenuAbierto(false)} className="desplegable__item">
                                                Mis datos
                                            </Link>
                                        </li>
                                        <li>
                                            <button onClick={cerrarSesion} className="desplegable__item button">
                                                Cerrar sesión
                                            </button>
                                        </li>
                                    </ul>
                                )}
                            </li>
                        </> : <>
                            <li><Link to="/login" className="header__menu-user"><RiUser3Line size={20}/></Link></li>
                        </>}
                        <li><Link to="/add" className="btn-primary btn--sm">Vender producto</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    </>
}

export default Header