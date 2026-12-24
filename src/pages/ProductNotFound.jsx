import { Link } from "react-router-dom"
import { RiArrowLeftLine } from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"

function ProductNotFound(){
    return <>
        <Header />

        <main className="product-detail">
            <div className="product-detail__state-box">
                <h1>Producto no encontrado</h1>
                <p>{"El artículo que buscas no existe o fue eliminado."}</p>
                <Link to="/" className="btn-primary">
                    <RiArrowLeftLine size={18} />
                    <span>Volver al catálogo</span>
                </Link>
            </div>
        </main>
        
        <Footer />
    </>
}

export default ProductNotFound