import { RiMailLine } from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"

function Contacto() {
    return <>
        <Header />
        
        <main className="info-page">
            <header className="info-page__header">
                <RiMailLine size={32} className="info-page__icon" aria-hidden="true" />
                <h1 className="info-page__title">Contacto</h1>
            </header>

            <p className="info-page__intro">
                ¿Tienes alguna duda, sugerencia o problema con un anuncio? Estamos aquí para ayudarte.
            </p>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">Atención al usuario</h2>
                <p className="info-page__text">
                    Puedes escribirnos directamente a nuestro correo electrónico de soporte:
                </p>
                <div className="info-page__highlight">
                    <p className="info-page__text" style={{ margin: 0 }}>
                        <strong>Email:</strong>{" "}
                        <a href="mailto:soporte@recycle.com" className="info-page__link">
                            soporte@recycle.com
                        </a>
                    </p>
                </div>
            </section>

            <section className="info-page__section">
                <h2 className="info-page__subtitle">Horario de respuesta</h2>
                <p className="info-page__text">
                    Nuestro equipo revisa los mensajes de lunes a viernes, de 9:00 a 18:00. Intentaremos responderte en un plazo máximo de 24 a 48 horas laborables.
                </p>
            </section>
        </main>

        <Footer />
    </>
}

export default Contacto