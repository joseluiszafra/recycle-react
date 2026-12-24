import { Link } from "react-router-dom"
import { RiShieldCheckLine } from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"

function Seguridad() {
    return <>
        <Header />
        <main className="info-page">
            <header className="info-page__header">
                <RiShieldCheckLine size={32} className="info-page__icon" aria-hidden="true" />
                <h1 className="info-page__title">Seguridad y confianza</h1>
            </header>

            <p className="info-page__intro">
                Tu tranquilidad es nuestra prioridad. Sigue estos consejos básicos para que tus compras y ventas sean siempre seguras.
            </p>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">Consejos para comprar</h2>
                <ul className="info-page__list">
                    <li>Revisa bien las fotos y la descripción antes de cerrar el trato.</li>
                    <li>Si el precio parece demasiado bueno para ser verdad, desconfía.</li>
                    <li>Si hacéis el trato en persona, quedad en un lugar público y bien iluminado.</li>
                </ul>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">Consejos para vender</h2>
                <ul className="info-page__list">
                    <li>Sé honesto sobre el estado del producto e indica si tiene algún desperfecto.</li>
                    <li>No entregues el artículo hasta confirmar que has recibido el pago acordado.</li>
                    <li>No compartas datos bancarios sensibles o contraseñas con otros usuarios.</li>
                </ul>
            </section>

            <div className="info-page__highlight">
                <p className="info-page__text" style={{ margin: 0 }}>
                    <strong>¿Has visto algo sospechoso?</strong> Escríbenos a través de nuestra sección de{" "}
                    <Link to="/contacto" className="info-page__link">contacto</Link> para que podamos revisarlo.
                </p>
            </div>
        </main>
        <Footer />
    </>
}

export default Seguridad