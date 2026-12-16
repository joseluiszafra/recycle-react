import { useState,useEffect,useContext } from "react"
import Product from "../components/Product"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Contexto from "../context/Contexto"
import { obtenerMisProductos } from "../services/productosAPIs"

function MyProducts() {

    let {token} = useContext(Contexto)
    let [productos,setProductos] = useState([])
    let [cargando, setCargando] = useState(true)
    let [error, setError] = useState(null)

    useEffect(() => {
        setCargando(true)
        setError(null)

        if(token){
            obtenerMisProductos(token)
            .then(productos => setProductos(productos))
            .catch(() => setError("No se pudieron cargar los productos. Inténtalo de nuevo."))
            .finally(() => setCargando(false))
        }
    }, [])

    function borrarProducto(id){
        setProductos(productos.filter( producto => producto._id != id))
    }

    function actualizarProducto(id,titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible){
        setProductos(productos.map( producto => {
            
            if(producto._id == id){
                producto.titulo = titulo
                producto.descripcion = descripcion
                producto.precio = precio
                producto.categoria = categoria
                producto.estado = estado
                producto.imagenes = imagenes
                producto.metodoEntrega = metodoEntrega
                producto.disponible = disponible
            }

            return producto
        }))
    }

    return <>
            <Header />
            <main className="block">
                <h1>Mis productos.</h1>
                {cargando && <p>Cargando productos...</p>}
                {error && <p className="error">{error}</p>}
                {!cargando && !error && (
                    <ul className="product__gallery">
                        {
                            productos.map(({_id,titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible}) => <Product key={_id}
                                                                id={_id}
                                                                titulo={titulo}
                                                                descripcion={descripcion}
                                                                precio={precio}
                                                                categoria={categoria}
                                                                estado={estado}
                                                                imagenes={imagenes}
                                                                metodoEntrega={metodoEntrega}
                                                                disponible={disponible}
                                                                borrarProducto={borrarProducto}
                                                                actualizarProducto={actualizarProducto}
                                                        />)
                        }
                    </ul>
                )}
            </main>
            <Footer />
            </>
}


export default MyProducts

