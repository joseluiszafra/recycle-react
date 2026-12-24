import { Link } from "react-router-dom"
import { RiLockLine } from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"

function Privacidad() {
    return <>
        <Header />
        <main className="info-page">
            <header className="info-page__header">
                <RiLockLine size={32} className="info-page__icon" aria-hidden="true" />
                <h1 className="info-page__title">Política de privacidad</h1>
            </header>

            <p className="info-page__intro">
                En ReCycle nos tomamos muy en serio la protección de tus datos personales. A continuación te explicamos de forma clara qué información recopilamos, cómo la utilizamos y qué control tienes sobre ella.
            </p>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">1. Datos que recopilamos</h2>
                <p className="info-page__text">
                    Únicamente recopilamos la información estrictamente necesaria para ofrecerte el servicio:
                </p>
                <ul className="info-page__list">
                    <li><strong>Datos de registro:</strong> Nombre, dirección de correo electrónico, foto de perfil (opcional) y contraseña almacenada de forma cifrada.</li>
                    <li><strong>Contenido que publicas:</strong> Fotografías, títulos, descripciones, precios y estado de los artículos que subes al catálogo.</li>
                    <li><strong>Datos técnicos de sesión:</strong> Identificadores de sesión guardados en tu navegador (como el token de acceso) para mantener tu cuenta abierta de forma segura.</li>
                </ul>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">2. Cómo utilizamos tu información</h2>
                <p className="info-page__text">
                    Usamos tus datos exclusivamente para gestionar tu cuenta, mostrar tus anuncios al resto de usuarios, mantener la seguridad de la plataforma y atender tus consultas de soporte.
                </p>
                <p className="info-page__text">
                    En ningún caso vendemos, alquilamos ni cedemos tus datos personales a terceros con fines publicitarios o comerciales.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">3. Almacenamiento y seguridad</h2>
                <p className="info-page__text">
                    Aplicamos medidas técnicas razonables para proteger tu información frente a accesos no autorizados, pérdida o alteración. Tus datos se conservarán mientras mantengas tu cuenta activa en la plataforma.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">4. Servicios de terceros</h2>
                <p className="info-page__text">
                    Para el correcto funcionamiento de la web, utilizamos proveedores tecnológicos de confianza (por ejemplo, para el alojamiento de imágenes de perfil y productos). Estos servicios solo tratan los archivos necesarios para mostrar el contenido correctamente.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">5. Tus derechos</h2>
                <p className="info-page__text">
                    Tienes derecho a acceder, rectificar o eliminar tus datos personales en cualquier momento. Puedes gestionar tu información o dar de baja tu cuenta directamente desde{" "}
                    <Link to="/my-account" className="info-page__link">Mis datos</Link>, o escribirnos a través de nuestra página de{" "}
                    <Link to="/contacto" className="info-page__link">contacto</Link> si necesitas ayuda.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">6. Cambios en esta política</h2>
                <p className="info-page__text">
                    Podemos actualizar esta política de privacidad ocasionalmente para adaptarla a mejoras del servicio o cambios legales. Te recomendamos revisarla periódicamente.
                </p>
            </section>
        </main>
        
        <Footer />
    </>
}

export default Privacidad