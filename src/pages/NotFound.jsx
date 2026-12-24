import { Link } from "react-router-dom"
import { RiRecycleLine } from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"

function NotFound() {
    return <>
        <Header />

        <main className="not-found">
            <div className="not-found__content">
                <span className="not-found__badge">
                    <RiRecycleLine size={14} aria-hidden="true" />
                    <span>Moda circular</span>
                </span>

                <span className="not-found__code" aria-hidden="true">
                    404
                </span>

                <h1 className="not-found__title">
                    Vaya, esta página no existe
                </h1>

                <p className="not-found__text">
                    Parece que el enlace está roto o el artículo ya encontró una segunda vida.
                </p>

                <div className="not-found__actions">
                    <Link to="/" className="btn-primary btn--shadow btn--rect btn--nowrap">
                        Volver al inicio
                    </Link>
                    <Link to="/#catalogo" className="not-found__btn-secondary">
                        Explorar catálogo
                    </Link>
                </div>
            </div>
        </main>

        <Footer />
    </>
}

export default NotFound