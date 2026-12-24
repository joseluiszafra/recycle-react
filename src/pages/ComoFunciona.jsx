import { Link } from "react-router-dom"
import { RiRecycleLine } from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"

function ComoFunciona() {
    return <>
        <Header />

        <main className="info-page">
            <header className="info-page__header">
                <RiRecycleLine size={32} className="info-page__icon" aria-hidden="true" />
                <h1 className="info-page__title">Cómo funciona ReCycle</h1>
            </header>

            <p className="info-page__intro">
                Comprar y vender artículos de segunda mano en ReCycle es rápido, sencillo y contribuye a un consumo más sostenible.
            </p>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">Si quieres vender</h2>
                <ol className="info-page__list">
                    <li>
                        <strong>Crea tu cuenta:</strong>{" "}
                        <Link to="/add-user" className="info-page__link">Regístrate gratis</Link> en menos de un minuto.
                    </li>
                    <li>
                        <strong>Publica tu artículo:</strong> Ve a{" "}
                        <Link to="/add" className="info-page__link">Publicar producto</Link>, sube buenas fotos, añade una descripción clara y fija un precio justo.
                    </li>
                    <li>
                        <strong>Vende y recicla:</strong> Gestiona tus anuncios desde tu perfil y acuerda la entrega con el comprador.
                    </li>
                </ol>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">Si quieres comprar</h2>
                <ol className="info-page__list">
                    <li><strong>Explora el catálogo:</strong> Filtra por categorías como Electrónica, Hogar, Moda o Deporte.</li>
                    <li><strong>Elige lo que necesitas:</strong> Revisa las fotos, el estado y los métodos de entrega disponibles.</li>
                    <li><strong>Contacta y compra:</strong> Habla con el vendedor para resolver dudas y cerrar el trato.</li>
                </ol>
            </section>
        </main>

        <Footer />
    </>
}

export default ComoFunciona