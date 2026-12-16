import { Link } from "react-router-dom"
import { RiLeafLine } from "@remixicon/react";
import recycleLogo from "../media/recycle.svg"

function Footer(){
    return <>
            <footer className="footer">
                <div className="footer__container block">
                    <div className="footer__grid">
                        <div className="footer__column">
                            <Link to="/"><img src={recycleLogo} alt="logo" /></Link>
                            <p className="footer__description">
                                Compra y vende artículos de segunda mano de forma sencilla,
                                segura y sostenible. Dale una nueva vida a lo que ya no usas.
                            </p>
                        </div>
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

                    <div className="footer__bottom">
                        <p>
                            © 2026 ReCycle. Todos los derechos reservados.
                        </p>
                        <p className="footer__sustainable">
                            Hecho con 
                            <RiLeafLine
                            size={15}
                            className="footer__leaf-icon"
                            aria-hidden="true"
                            /> 
                            para un consumo más sostenible
                        </p>
                    </div>
                </div>
            </footer>
            </>
}

export default Footer