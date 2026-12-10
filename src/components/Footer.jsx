import { Link } from "react-router-dom"
import recycleLogo from "../media/recycle.svg"

function Footer(){
    return <>
            <footer className="footer">
                <div className="footer__container">
                    {/* Sección superior con 4 columnas */}
                    <div className="footer__grid">
                        {/* Columna 1: Marca y descripción */}
                        <div className="footer__brand">
                            <Link to="/"><img src={recycleLogo} alt="logo" /></Link>
                            <p className="footer__description">
                                Compra y vende artículos de segunda mano de forma sencilla,
                                segura y sostenible. Dale una nueva vida a lo que ya no usas.
                            </p>
                        </div>

                        {/* Columna 2: Explorar */}
                        <div className="footer__column">
                            <h3 className="footer__title">EXPLORAR</h3>
                            <ul className="footer__list">
                                <li><Link to="/">Todos los productos</Link></li>
                                <li><Link to="/?categoria=electronica">Electrónica</Link></li>
                                <li><Link to="/?categoria=hogar">Hogar y Jardín</Link></li>
                                <li><Link to="/?categoria=moda">Moda y Accesorios</Link></li>
                                <li><Link to="/?categoria=deporte">Deporte</Link></li>
                            </ul>
                        </div>

                        {/* Columna 3: Cuenta */}
                        <div className="footer__column">
                            <h3 className="footer__title">CUENTA</h3>
                            <ul className="footer__list">
                                <li><Link to="/login">Iniciar sesión</Link></li>
                                <li><Link to="/add-user">Registrarse</Link></li>
                                <li><Link to="/add">Publicar producto</Link></li>
                                <li><Link to="/my-products">Mis productos</Link></li>
                                <li><Link to="/my-account">Mis datos</Link></li>
                            </ul>
                        </div>

                        {/* Columna 4: Información */}
                        <div className="footer__column">
                            <h3 className="footer__title">INFORMACIÓN</h3>
                            <ul className="footer__list">
                                <li><Link to="/como-funciona">Cómo funciona</Link></li>
                                <li><Link to="/seguridad">Seguridad y confianza</Link></li>
                                <li><Link to="/privacidad">Política de privacidad</Link></li>
                                <li><Link to="/terminos">Términos y condiciones</Link></li>
                                <li><Link to="/contacto">Contacto</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* Barra inferior */}
                    <div className="footer__bottom">
                        <p className="footer__copyright">
                            © 2026 ReCycle. Todos los derechos reservados.
                        </p>
                        <p className="footer__sustainable">
                            Hecho con
                            {/* <svg
                                className="footer__leaf-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                            </svg> */}
                            para un consumo más sostenible
                        </p>
                    </div>
                </div>
            </footer>
            </>
}

export default Footer