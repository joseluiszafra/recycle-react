import { Link } from "react-router-dom"
import { RiFileTextLine } from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"

function Terminos() {
    return <>
        <Header />
        <main className="info-page">
            <header className="info-page__header">
                <RiFileTextLine size={32} className="info-page__icon" aria-hidden="true" />
                <h1 className="info-page__title">Términos y condiciones</h1>
            </header>

            <p className="info-page__intro">
                Bienvenido a ReCycle. Al registrarte o utilizar nuestra plataforma, aceptas cumplir las siguientes condiciones de uso diseñadas para garantizar una comunidad segura y respetuosa.
            </p>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">1. Naturaleza del servicio</h2>
                <p className="info-page__text">
                    ReCycle es una plataforma digital que pone en contacto a usuarios particulares interesados en comprar y vender artículos de segunda mano. ReCycle no es propietario de los productos anunciados ni participa directamente en los acuerdos económicos o entregas entre usuarios.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">2. Registro y responsabilidad de la cuenta</h2>
                <p className="info-page__text">
                    Para publicar anuncios debes crear una cuenta proporcionando datos reales y actualizados. Eres el único responsable de mantener la confidencialidad de tu contraseña y de toda la actividad que se realice desde tu perfil.
                </p>
                <p className="info-page__text">
                    Nos reservamos el derecho de suspender o cancelar cuentas que incumplan estas normas, realicen prácticas fraudulentas o perjudiquen a otros miembros de la comunidad.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">3. Publicación de anuncios y artículos prohibidos</h2>
                <p className="info-page__text">
                    Al publicar un producto, te comprometes a subir fotografías reales del artículo y a describir con honestidad su estado y posibles desperfectos. Queda estrictamente prohibido publicar:
                </p>
                <ul className="info-page__list">
                    <li>Artículos ilegales, robados o cuya venta esté restringida por ley.</li>
                    <li>Falsificaciones, réplicas no autorizadas o productos que infrinjan derechos de autor.</li>
                    <li>Objetos peligrosos, sustancias prohibidas o contenido ofensivo y discriminatorio.</li>
                    <li>Anuncios engañosos, duplicados de forma masiva o spam.</li>
                </ul>
                <p className="info-page__text">
                    ReCycle podrá retirar sin previo aviso cualquier anuncio que vulnere estas reglas.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">4. Transacciones entre usuarios</h2>
                <p className="info-page__text">
                    Las condiciones de pago, envío o entrega en mano se acuerdan directamente entre comprador y vendedor. Recomendamos revisar siempre el artículo antes de finalizar la compra y seguir nuestras recomendaciones de{" "}
                    <Link to="/seguridad" className="info-page__link">Seguridad y confianza</Link>.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">5. Propiedad intelectual</h2>
                <p className="info-page__text">
                    El diseño, logotipo, textos y estructura de ReCycle pertenecen a la plataforma y no pueden ser copiados ni utilizados sin autorización. Por tu parte, mantienes los derechos sobre las fotos y textos que subas, otorgándonos permiso únicamente para mostrarlos dentro de la web mientras tu anuncio esté activo.
                </p>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">6. Modificación de los términos</h2>
                <p className="info-page__text">
                    Podemos modificar estos términos y condiciones en cualquier momento para adaptarlos a nuevas funcionalidades o requisitos legales. El uso continuado de la plataforma tras su actualización implica la aceptación de las nuevas condiciones.
                </p>
            </section>
        </main>
        <Footer />
    </>
}

export default Terminos